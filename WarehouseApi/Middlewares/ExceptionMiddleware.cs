using Microsoft.AspNetCore.Diagnostics;
using Microsoft.AspNetCore.Mvc;
using Microsoft.Extensions.Options;

using WarehouseApi.Exceptions;
using WarehouseApi.Extensions;
using WarehouseApi.Services;

namespace WarehouseApi.Middlewares;

[AutoConstructor]
public partial class ExceptionHandlerMiddleware : IExceptionHandler {
	private readonly IProblemDetailsService _problemDetailsService;

	// -----------------------------------------------------

	public async ValueTask<bool> TryHandleAsync(
		HttpContext httpContext, Exception exception, 
		CancellationToken cancellationToken
	) {
		var problem = exception switch {
			ProblemException e => e.Problem,
			_ => new ProblemDetails {
				Status = StatusCodes.Status500InternalServerError,
				Title = exception.GetType().Name,
			},
		};

		problem.Detail = exception.Message;
#if DEBUG
		problem.Extensions = new Dictionary<string, object?> {
			["stackTrace"] = exception.StackTrace,
		};
#endif

		httpContext.Response.StatusCode = problem.Status!.Value;

		await _problemDetailsService.WriteAsync(
			new ProblemDetailsContext {
				HttpContext = httpContext,
				ProblemDetails = problem
			});
		return true;
	}
}
