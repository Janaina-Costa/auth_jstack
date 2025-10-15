import { ZodError } from 'zod';
import { IController, IRequest, IResponse } from '../interfaces/IController';
import { validation } from '../validators';
import { SignUpUseCase } from '../useCases/SignUpUseCase';
import { AccountErrors } from '../../Errors/AccountErrors';

export class SignUpController implements IController {
  constructor(private readonly signUpUseCase: SignUpUseCase) {}

  async handle({ body }: IRequest): Promise<IResponse> {
    try {
      const { name, email, password } = validation(body);

      await this.signUpUseCase.execute({ name, email, password });

      return {
        statusCode: 201,
        body: {},
      };
    } catch (error) {
      if (error instanceof ZodError) {
        return {
          statusCode: 400,
          body: error.issues,
        };
      }

      if(error instanceof AccountErrors){
        return{
            statusCode: 409,
            body:{
                message:error.name
            }
        }
      }
      throw error;
    }
  }
}
