using Microsoft.AspNetCore.Mvc;

namespace WarehouseApi.Exceptions;

public class ProblemException : Exception {
	public ProblemDetails Problem { get; init; }

	public ProblemException(ProblemDetails problem) {
		Problem = problem;
	}

	public ProblemException(
		string? detail,
		string? instance,
		int? statusCode,
		string? title,
		string? type
	) : this(new ProblemDetails {
		Detail = detail,
		Instance = instance,
		Status = statusCode,
		Title = title,
		Type = type
	}) { }
}
