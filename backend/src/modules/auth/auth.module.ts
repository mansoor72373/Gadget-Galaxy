import { Body, Controller, Get, Module, Post, Req, Res } from '@nestjs/common';
import { TypeOrmModule } from '@nestjs/typeorm';
import { Public, Roles, RequestUser } from '../shared/auth';
import { AuthService } from './auth.service';
import { AcceptManagerInviteDto, InviteManagerDto, LoginDto, RegisterDto } from './auth.dto';
import { UserEntity } from './user.entity';
import { ManagerInvitationEntity } from './manager-invitation.entity';
import { ApiBearerAuth, ApiCookieAuth, ApiOperation, ApiTags } from '@nestjs/swagger';
interface AuthRequest { user: RequestUser }
interface CookieResponse { cookie(name: string, value: string, options: Record<string, unknown>): void; clearCookie(name: string, options: Record<string, unknown>): void }
interface SessionResponse { accessToken: string; user: { id: number; email: string; displayName: string; role: string } }

@Controller('auth')
@ApiTags('Authentication')
class AuthController {
  constructor(private readonly auth: AuthService) {}
  @Public() @Post('register') @ApiOperation({ summary: 'Register a customer account' }) async register(@Body() input: RegisterDto, @Res({ passthrough: true }) response: CookieResponse) { return this.withSessionCookie(response, await this.auth.register(input)); }
  @Public() @Post('login') @ApiOperation({ summary: 'Sign in and issue a session cookie' }) async login(@Body() input: LoginDto, @Res({ passthrough: true }) response: CookieResponse) { return this.withSessionCookie(response, await this.auth.login(input)); }
  @Get('session') @ApiCookieAuth('cookie-session') @ApiBearerAuth('bearer-session') @ApiOperation({ summary: 'Get the current authenticated account' }) async current(@Req() req: AuthRequest) { return { user: await this.auth.profile(req.user.id) }; }
  @Post('logout') @ApiCookieAuth('cookie-session') @ApiBearerAuth('bearer-session') @ApiOperation({ summary: 'Clear the current session cookie' }) logout(@Res({ passthrough: true }) response: CookieResponse) { response.clearCookie('gadget_galaxy_session', this.cookieOptions()); return { signedOut: true }; }
  @Roles('admin') @Post('manager-invitations') @ApiCookieAuth('cookie-session') @ApiBearerAuth('bearer-session') @ApiOperation({ summary: 'Create a manager invitation (admin only)' }) createManagerInvite(@Body() input: InviteManagerDto, @Req() req: AuthRequest) { return this.auth.createManagerInvite(input, req.user.id); }
  @Public() @Post('manager-invitations/accept') @ApiOperation({ summary: 'Accept a manager invitation and issue a session cookie' }) async acceptManagerInvite(@Body() input: AcceptManagerInviteDto, @Res({ passthrough: true }) response: CookieResponse) { return this.withSessionCookie(response, await this.auth.acceptManagerInvite(input)); }
  private withSessionCookie(response: CookieResponse, session: SessionResponse) { response.cookie('gadget_galaxy_session', session.accessToken, this.cookieOptions()); return session; }
  private cookieOptions(): Record<string, unknown> { return { httpOnly: true, sameSite: 'lax', secure: process.env.NODE_ENV === 'production', path: '/api', maxAge: 12 * 60 * 60 * 1000 }; }
}

@Module({ imports: [TypeOrmModule.forFeature([UserEntity, ManagerInvitationEntity])], controllers: [AuthController], providers: [AuthService] })
export class AuthModule {}
