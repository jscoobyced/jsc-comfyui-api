import {
  Request as ExpressRequest,
  Response as ExpressResponse,
} from 'express';

export const defaultRoute = (
  request: ExpressRequest,
  response: ExpressResponse,
) => {
  // eslint-disable-next-line @typescript-eslint/no-unused-expressions
  request;
  const message = process.env.APP_NAME ?? 'JSC ComfyUI API';
  response.send(message);
};
