using System.Linq.Expressions;

using Microsoft.EntityFrameworkCore;

namespace WarehouseApi.Extensions;

public static class QueryExtensions {
	public static IQueryable<T> Paginate<T>(this IQueryable<T> query, int page, int pageSize) {
		if (page < 0 || pageSize <= 0) {
			return query;
		}
		
		return query
			.Skip(page * pageSize)
			.Take(pageSize);
	}

	public static IQueryable<T> SortOnSelector<T, TKey>(
		this IQueryable<T> query,
		Expression<Func<T, TKey>> selector,
		bool descending = false
	) {
		return descending
			 ? query.OrderByDescending(selector)
			 : query.OrderBy(selector);
	}

	public static IQueryable<T> FilterIf<T>(
		this IQueryable<T> query,
		bool condition, 
		Expression<Func<T, bool>> filter
	) {
		return condition 
			? query.Where(filter)
			: query;
	}

	public static IQueryable<T> FoldNull<T>(this IQueryable<T?> query) {
		return query
			.Where(e => e != null)
			.Select(e => e!);
	}

	public static IQueryable<T> WithTracking<T>(this IQueryable<T> query, bool tracked)
		where T : class
	{
		return tracked 
			? query 
			: query.AsNoTracking();
	}
}
