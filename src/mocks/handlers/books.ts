import { SAMPLE_BOOK_SLUG, sampleBook } from '../fixtures/sampleBook';
import { notFound, route } from '../router';

export const bookRoutes = [
  route('get', '/books/{slug}', ({ params }) =>
    params.slug === SAMPLE_BOOK_SLUG ? { status: 200, body: sampleBook } : notFound(`No published book at ${params.slug ?? ''}`),
  ),
  route('get', '/editions/{editionId}/book', ({ params }) =>
    params.editionId === sampleBook.edition ? { status: 200, body: sampleBook } : notFound('No such edition'),
  ),
];
