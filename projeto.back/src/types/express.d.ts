import 'express';

declare module 'express-serve-static-core' {
  interface Request {
    barbeiroId?: number;
  }
}