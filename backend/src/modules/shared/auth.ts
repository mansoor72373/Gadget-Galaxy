import { CanActivate, ExecutionContext, Injectable, SetMetadata, UnauthorizedException, ForbiddenException } from '@nestjs/common';
import { Reflector } from '@nestjs/core';
import { createHmac, timingSafeEqual } from 'crypto';

export type UserRole = 'customer' | 'manager' | 'admin';
export interface RequestUser { id: number; email: string; role: UserRole }
export const Roles = (...roles: UserRole[]) => SetMetadata('roles', roles);
export const Public = () => SetMetadata('public', true);
export function signToken(user: RequestUser, secret: string): string {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const payload = Buffer.from(JSON.stringify({ sub: user.id, email: user.email, role: user.role, exp: Math.floor(Date.now() / 1000) + 60 * 60 * 12 })).toString('base64url');
  const data = `${header}.${payload}`;
  return `${data}.${createHmac('sha256', secret).update(data).digest('base64url')}`;
}

@Injectable()
export class AccessGuard implements CanActivate {
  constructor(private readonly reflector: Reflector) {}
  canActivate(context: ExecutionContext): boolean {
    if (this.reflector.getAllAndOverride<boolean>('public', [context.getHandler(), context.getClass()])) return true;
    const request = context.switchToHttp().getRequest<{ headers: { authorization?: string; cookie?: string }; user?: RequestUser }>();
    const headerToken = request.headers.authorization?.replace(/^Bearer\s+/i, '');
    const cookieToken = request.headers.cookie?.split(';').map((part) => part.trim()).find((part) => part.startsWith('gadget_galaxy_session='))?.slice('gadget_galaxy_session='.length);
    let token = headerToken;
    if (!token && cookieToken) { try { token = decodeURIComponent(cookieToken); } catch { token = undefined; } }
    const secret = process.env.JWT_SECRET;
    if (!token || !secret || secret.length < 32) throw new UnauthorizedException('Sign in is required.');
    const parts = token.split('.');
    if (parts.length !== 3) throw new UnauthorizedException('Your session is invalid. Sign in again.');
    const data = `${parts[0]}.${parts[1]}`;
    const expected = createHmac('sha256', secret).update(data).digest();
    let actual: Buffer;
    try { actual = Buffer.from(parts[2], 'base64url'); } catch { throw new UnauthorizedException('Your session is invalid. Sign in again.'); }
    if (actual.length !== expected.length || !timingSafeEqual(actual, expected)) throw new UnauthorizedException('Your session is invalid. Sign in again.');
    try {
      const payload = JSON.parse(Buffer.from(parts[1], 'base64url').toString()) as RequestUser & { sub: number; exp: number };
      if (payload.exp <= Date.now() / 1000 || !['customer', 'manager', 'admin'].includes(payload.role)) throw new Error('invalid');
      request.user = { id: payload.sub, email: payload.email, role: payload.role };
    } catch { throw new UnauthorizedException('Your session has expired. Sign in again.'); }
    const roles = this.reflector.getAllAndOverride<UserRole[]>('roles', [context.getHandler(), context.getClass()]);
    if (roles?.length && !roles.includes(request.user.role)) throw new ForbiddenException('You do not have access to this area.');
    return true;
  }
}
