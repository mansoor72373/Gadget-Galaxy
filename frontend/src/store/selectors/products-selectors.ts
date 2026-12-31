import type { RootState } from '../store';
import { emptyDetailsState, emptyQueryState, productQueryKey } from '../slices/products-slice';

export const selectProductsQuery = (state: RootState, query: ProductQuery = {}) =>
  state.products.byQuery[productQueryKey(query)] || emptyQueryState;
export const selectProductDetails = (state: RootState, id: number) =>
  state.products.details[id] || emptyDetailsState;
