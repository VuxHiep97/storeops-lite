import * as Joi from 'joi';

//  Tạo schema kiểm tra environment variables
export const envValidationSchema = Joi.object({
  NODE_ENV: Joi.string()
    .valid('development', 'test', 'production')
    .default('development'),
  PORT: Joi.number().port().default(3000),
  POSTGRES_USER: Joi.string().min(1).required(),
  POSTGRES_PASSWORD: Joi.string().min(1).required(),
  POSTGRES_DB: Joi.string().min(1).required(),
  POSTGRES_PORT: Joi.number().port().default(5432),
  DATABASE_URL: Joi.string().required(),
});
