import { HttpException } from '@nestjs/common';
import { ValidationResultDto } from './dto';

export class Exception extends HttpException {
  readonly errors: ValidationResultDto[];

  constructor(
    message: string,
    status: number,
    errors: ValidationResultDto[] = [],
  ) {
    super(message, status);
    if (!errors.length) {
      this.errors = [{ message }];
    } else {
      this.errors = errors;
    }
  }

  getResponse(): ValidationResultDto[] {
    return this.errors;
  }
}
