import { AccountErrors } from '../../Errors/AccountErrors';
import { prismaClient } from '../libs/prismaClient';
import { hash } from 'bcryptjs';

export interface IInput {
  name: string;
  email: string;
  password: string;
}

export type TOutput = void;

export class SignUpUseCase {
  async execute({ email, name, password }: IInput): Promise<TOutput> {
    const accountAlreadyExiste = await prismaClient.account.findUnique({
      where: { email },
    });

    if (accountAlreadyExiste) {
      throw new AccountErrors();
    }

    const hashPassword = await hash(password, 10);

    await prismaClient.account.create({
      data: {
        name,
        email,
        password: hashPassword,
      },
    });
  }
}
