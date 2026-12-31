import { ConflictException, Injectable, OnModuleInit, UnauthorizedException, BadRequestException } from '@nestjs/common';
import { InjectRepository } from '@nestjs/typeorm';
import { createHash, randomBytes, scrypt as scryptCallback, timingSafeEqual } from 'crypto';
import { promisify } from 'util';
import { DataSource, IsNull, Repository } from 'typeorm';
import { signToken } from '../shared/auth';
import { AcceptManagerInviteDto, InviteManagerDto, LoginDto, RegisterDto } from './auth.dto';
import { UserEntity } from './user.entity';
import { ManagerInvitationEntity } from './manager-invitation.entity';
const scrypt = promisify(scryptCallback);

@Injectable()
export class AuthService implements OnModuleInit {
  constructor(@InjectRepository(UserEntity) private readonly users: Repository<UserEntity>, @InjectRepository(ManagerInvitationEntity) private readonly invitations: Repository<ManagerInvitationEntity>, private readonly dataSource: DataSource) {}
  async onModuleInit(): Promise<void> {
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret || jwtSecret.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters before the API can start.');
    const email = process.env.ADMIN_EMAIL?.trim().toLowerCase(); const password = process.env.ADMIN_PASSWORD;
    if (!email || !password) return;
    if (password.length < 12) throw new Error('ADMIN_PASSWORD must contain at least 12 characters.');
    const configuredAccount = await this.users.findOne({ where: { email } });
    if (configuredAccount && configuredAccount.role !== 'admin') throw new Error('ADMIN_EMAIL is already assigned to a non-admin account. Choose an email that is not registered as a customer or manager.');
    const existingAdmin = configuredAccount || await this.users.findOne({ where: { role: 'admin' }, order: { id: 'ASC' } });
    const salt = randomBytes(16).toString('hex'); const key = await scrypt(password, salt, 64) as Buffer;
    await this.users.save(this.users.create({ ...(existingAdmin || {}), email, displayName: process.env.ADMIN_NAME?.trim() || existingAdmin?.displayName || 'Gadget Galaxy Admin', passwordHash: `${salt}:${key.toString('hex')}`, role: 'admin' }));
  }
  async register(input: RegisterDto) {
    const email = input.email.trim().toLowerCase();
    if (await this.users.exists({ where: { email } })) throw new ConflictException('An account with this email already exists.');
    const salt = randomBytes(16).toString('hex');
    const key = await scrypt(input.password, salt, 64) as Buffer;
    const user = await this.users.save(this.users.create({ email, displayName: input.displayName.trim(), passwordHash: `${salt}:${key.toString('hex')}`, role: 'customer' }));
    return this.session(user);
  }
  async login(input: LoginDto) {
    const user = await this.users.createQueryBuilder('user').addSelect('user.passwordHash').where('user.email = :email', { email: input.email.trim().toLowerCase() }).getOne();
    if (!user) throw new UnauthorizedException('Email or password is incorrect.');
    const [salt, stored] = user.passwordHash.split(':');
    const key = await scrypt(input.password, salt, 64) as Buffer;
    const expected = Buffer.from(stored, 'hex');
    if (key.length !== expected.length || !timingSafeEqual(key, expected)) throw new UnauthorizedException('Email or password is incorrect.');
    return this.session(user);
  }
  async profile(id: number) {
    const user = await this.users.findOne({ where: { id } });
    if (!user) throw new UnauthorizedException('Your account is no longer available. Sign in again.');
    return { id: user.id, email: user.email, displayName: user.displayName, role: user.role };
  }
  async createManagerInvite(input: InviteManagerDto, createdBy: number) {
    const email = input.email.trim().toLowerCase();
    if (await this.users.exists({ where: { email } })) throw new ConflictException('An account with this email already exists.');
    await this.invitations.delete({ email, acceptedAt: IsNull() });
    const token = randomBytes(32).toString('base64url');
    await this.invitations.save(this.invitations.create({ email, displayName: input.displayName.trim(), tokenHash: createHash('sha256').update(token).digest('hex'), expiresAt: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000), acceptedAt: null, createdBy }));
    return { email, expiresInDays: 7, inviteToken: token };
  }
  async acceptManagerInvite(input: AcceptManagerInviteDto) {
    const tokenHash = createHash('sha256').update(input.token).digest('hex');
    const user = await this.dataSource.transaction(async (manager) => {
      const invite = await manager.findOne(ManagerInvitationEntity, { where: { tokenHash }, lock: { mode: 'pessimistic_write' } });
      if (!invite || invite.acceptedAt || invite.expiresAt.getTime() <= Date.now()) throw new BadRequestException('This manager invitation is invalid or expired. Ask an admin to send another invite.');
      if (await manager.exists(UserEntity, { where: { email: invite.email } })) throw new ConflictException('An account with this email already exists.');
      const salt = randomBytes(16).toString('hex'); const key = await scrypt(input.password, salt, 64) as Buffer;
      const created = await manager.save(UserEntity, manager.create(UserEntity, { email: invite.email, displayName: invite.displayName, passwordHash: `${salt}:${key.toString('hex')}`, role: 'manager' }));
      invite.acceptedAt = new Date(); await manager.save(invite); return created;
    });
    return this.session(user);
  }
  private session(user: UserEntity) {
    const safeUser = { id: user.id, email: user.email, displayName: user.displayName, role: user.role };
    const secret = process.env.JWT_SECRET;
    if (!secret || secret.length < 32) throw new Error('JWT_SECRET must contain at least 32 characters.');
    return { accessToken: signToken(safeUser, secret), user: safeUser };
  }
}
