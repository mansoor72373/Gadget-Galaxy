import { IsEmail, IsString, MaxLength, MinLength } from 'class-validator';
import { ApiProperty } from '@nestjs/swagger';
export class RegisterDto {
  @ApiProperty({ example: 'Alex Morgan', minLength: 2, maxLength: 120 }) @IsString() @MinLength(2) @MaxLength(120) displayName!: string;
  @ApiProperty({ example: 'alex@example.com', maxLength: 180 }) @IsEmail() @MaxLength(180) email!: string;
  @ApiProperty({ minLength: 10, maxLength: 100, writeOnly: true }) @IsString() @MinLength(10) @MaxLength(100) password!: string;
}
export class LoginDto {
  @ApiProperty({ example: 'alex@example.com' }) @IsEmail() email!: string;
  @ApiProperty({ minLength: 1, writeOnly: true }) @IsString() @MinLength(1) password!: string;
}
export class InviteManagerDto {
  @ApiProperty({ example: 'Alex Morgan', minLength: 2, maxLength: 120 }) @IsString() @MinLength(2) @MaxLength(120) displayName!: string;
  @ApiProperty({ example: 'alex@example.com', maxLength: 180 }) @IsEmail() @MaxLength(180) email!: string;
}
export class AcceptManagerInviteDto {
  @ApiProperty({ minLength: 40, maxLength: 200, writeOnly: true }) @IsString() @MinLength(40) @MaxLength(200) token!: string;
  @ApiProperty({ minLength: 10, maxLength: 100, writeOnly: true }) @IsString() @MinLength(10) @MaxLength(100) password!: string;
}
