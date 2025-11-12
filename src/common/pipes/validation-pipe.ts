import {
  ArgumentMetadata,
  BadRequestException,
  Injectable,
  PipeTransform,
  Type,
} from '@nestjs/common';
import { plainToInstance } from 'class-transformer';
import { validate, ValidationError } from 'class-validator';

@Injectable()
export class ValidationPipe implements PipeTransform<unknown> {
  /**
   * Transforms and validates incoming data.
   * @param value - The value to transform (usually request body).
   * @param metadata - Metadata containing metatype (DTO class).
   * @throws BadRequestException - If validation fails.
   */
  async transform<T>(value: T, metadata: ArgumentMetadata): Promise<T> {
    const { metatype } = metadata;

    if (!metatype || !this.shouldValidate(metatype)) {
      return value;
    }

    // Convert plain object to class instance
    const object = plainToInstance(metatype as Type<unknown>, value);

    // Validate using class-validator
    const errors = await validate(object as object, {
      enableDebugMessages: true,
    });

    if (errors.length > 0) {
      throw new BadRequestException(this.formatErrors(errors));
    }

    return object as T;
  }

  /**
   * Determines if validation should be applied.
   */
  private shouldValidate(metatype: Type<unknown>): boolean {
    const nonValidatable: Type<unknown>[] = [
      String,
      Boolean,
      Number,
      Array,
      Object,
    ];
    return !nonValidatable.includes(metatype);
  }

  /**
   * Converts ValidationError objects into a human-readable format.
   */
  private formatErrors(errors: ValidationError[]): Record<string, string[]> {
    const formatted: Record<string, string[]> = {};

    for (const error of errors) {
      if (error.constraints) {
        formatted[error.property] = Object.values(error.constraints);
      }
      if (error.children && error.children.length > 0) {
        Object.assign(formatted, this.formatErrors(error.children));
      }
    }

    return formatted;
  }
}
