import { InvalidCredencial } from '../../Errors/InvalidCredencial';
import { JWT_SECRET } from '../../settings';
import { prismaClient } from '../libs/prismaClient';
import { compare } from 'bcryptjs';
import { sign } from 'jsonwebtoken';

interface IInput {
  email: string;
  password: string;
}

interface TOutput {
  accessToken: string;
}

export class SignInUseCase {
  async execute({ email, password }: IInput): Promise<TOutput> {
    const accountData = await prismaClient.account.findFirst({
      where: { email },
    });

    if (!accountData) {
      throw new InvalidCredencial();
    }

    const isPasswordValid = await compare(password, accountData.password);
    if (!isPasswordValid) {
      throw new InvalidCredencial();
    }

    // depois de validar senha e email gera o token de acesso
    const accessToken = sign(
      {
        sub: accountData.id,
      },
      JWT_SECRET,
      { expiresIn: '1d' }
    );

    return { accessToken };
  }
}
