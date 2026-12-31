import { ArgumentsHost, Catch, ExceptionFilter, HttpException, HttpStatus } from '@nestjs/common';

interface ApiResponse { status(code: number): ApiResponse; json(body: unknown): void }
interface ApiRequest { url: string }

@Catch()
export class ApiExceptionFilter implements ExceptionFilter {
  catch(exception: unknown, host: ArgumentsHost): void {
    const context = host.switchToHttp();
    const response = context.getResponse<ApiResponse>();
    const request = context.getRequest<ApiRequest>();
    const status = exception instanceof HttpException ? exception.getStatus() : HttpStatus.INTERNAL_SERVER_ERROR;
    const rawResponse = exception instanceof HttpException ? exception.getResponse() : undefined;
    const rawMessage = typeof rawResponse === 'object' && rawResponse !== null && 'message' in rawResponse
      ? rawResponse.message
      : typeof rawResponse === 'string' ? rawResponse : undefined;
    const message = status >= 500
      ? 'The server could not complete the request. Please try again.'
      : Array.isArray(rawMessage) ? rawMessage.join(', ') : typeof rawMessage === 'string' ? rawMessage : 'The request could not be completed.';

    response.status(status).json({
      statusCode: status,
      notification: { type: 'error', message },
      timestamp: new Date().toISOString(),
      path: request.url,
    });
  }
}
