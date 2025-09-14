export type ResponseType<T> = {
    data: T[];
}

type PaginationMeta = {
    current_page: number,
    from: number,
    last_page: number,
    path: string,
    per_page: number,
    to: number,
    total: number
}

type PaginationLinks = {
    first: string,
    last: string,
    prev: string | null,
    next: string | null
}

export type PaginatedReponseType<T> = {
    data: T[];
    meta: PaginationMeta;
    links: PaginationLinks;
}

export type MessageResponseType = {
    success?: boolean;
    message: string;
}