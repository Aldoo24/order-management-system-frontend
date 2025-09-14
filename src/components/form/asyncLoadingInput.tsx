import { Autocomplete, AutocompleteItem } from "@heroui/autocomplete";
import { useInfiniteScroll } from "@heroui/use-infinite-scroll";
import { useEffect, useState } from "react";
import { Controller, useFormContext } from "react-hook-form";

export function useList({ queryFunction }: { queryFunction: any }) {
  const [items, setItems] = useState<any[]>([]);
  const {data, fetchNextPage, hasNextPage, isFetching} = queryFunction({ take: 10 });

  useEffect(() => {
    if (!data) return;

    const allItems = data.pages.flatMap((page: any) => page.data);
    const deduped = Array.from(new Map(allItems.map((item: any) => [item.id, item])).values());

    setItems(deduped);
  }, [data]);


  return {
    items,
    hasMore: hasNextPage,
    isLoading: isFetching,
    onLoadMore: fetchNextPage,
  };
}

type AsyncLoadingInputProps = {
    queryFunction: any
    name: string;
    label: string;
    filterIds?: (string | number | null)[];
}

export const AsyncLoadingInput = ({ queryFunction, name, label, filterIds = [] }: AsyncLoadingInputProps) => {
    const { control } = useFormContext();
    const [isOpen, setIsOpen] = useState(false);
    const {items, hasMore, isLoading, onLoadMore} = useList({ queryFunction });

    const [, scrollerRef] = useInfiniteScroll({
        hasMore,
        isEnabled: isOpen,
        shouldUseLoader: false,
        onLoadMore,
    });

    return (
        <Controller
            control={control}
            name={name}
            render={({ field }) => (
            <Autocomplete
                aria-label={name}
                label={label}
                isLoading={isLoading}
                onOpenChange={setIsOpen}
                scrollRef={scrollerRef}
                selectedKey={field.value}
                onSelectionChange={field.onChange}
            >
            {items.filter((item) => !filterIds?.includes(String(item.id)))
                  .map((item) => (
                <AutocompleteItem key={item.id} textValue={item.name}>
                {item.name}
                </AutocompleteItem>
            ))}
        </Autocomplete>
      )}
    />
    )
    
}