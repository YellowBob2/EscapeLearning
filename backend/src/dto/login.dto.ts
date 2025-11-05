import { IsEmail, IsString } from 'class-validator';

/**
 * DTO pour la connexion
 */
export class LoginDto {
  @IsEmail()
  email: string;

  @IsString()
  password: string;
}

