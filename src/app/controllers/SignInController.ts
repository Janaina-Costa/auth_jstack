import { ZodError } from 'zod';
import { IController, IRequest, IResponse } from '../interfaces/IController';
import { SignInUseCase } from '../useCases/SignInUseCase';
import { validation } from '../validators';
import { InvalidCredencial } from '../../Errors/InvalidCredencial';

export class SignInController implements IController {
  constructor(private readonly signInUseCase: SignInUseCase) {}

 async handle({body}: IRequest): Promise<IResponse> {
      try{
        const {email, password} = validation(body)
       const {accessToken} = await this.signInUseCase.execute({email, password})

        return({
            statusCode: 200,
            body: {accessToken}
        })

      }catch(error){
        if(error instanceof ZodError){
            return {
          statusCode: 400,
          body: error.issues,
        };
        }

        if(error instanceof InvalidCredencial){
            return{
                statusCode:401,
                body:{error: error.name}
            }
        }

         throw error;
      }
  }
}
