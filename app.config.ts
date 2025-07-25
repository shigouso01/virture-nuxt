export default defineAppConfig({
  ui: {
    container: {
      base: 'w-full max-w-full mx-auto px-4 sm:px-6 lg:px-6',
    },
    navigationMenu: {
      slots: {
        childLinkIcon: 'text-(--ui-text-muted) xsss',
        linkLeadingIcon: 'xs',
        linkTrailingIcon: 'xsxasd',
        childLinkLabelExternalIcon: 'asdadads',
        linkLabelExternalIcon: 'kadska',
      },
    },
    card: {
      slots: {
        root: 'rounded-xl',
      },
    },
    colors: {
      primary: 'virture',
    },
    badge: {
      compoundVariants: [
        {
          color: 'success',
          variant: 'solid',
          class: 'bg-(--ui-color-success-600)',
        },
      ],
      slots: {
        base: 'cursor-pointer',
      },
    },
    button: {
      slots: {
        base: 'cursor-pointer',
      },
      variants: {
        size: {
          md: {
            base: 'px-3 py-2 text-sm gap-1.5',
          },
        },
      },
    },
    formField: {
      slots: {
        root: 'group',
        label: 'group-focus-within:text-primary group-[.invalid]:text-(--ui-error) group-[.opened]:text-primary',
      },
    },
    table: {
      slots: {
        th: 'text-xs text-muted',
        td: 'text-toned',
      },
    },
    input: {
      variants: {
        size: {
          xl: {
            base: 'px-4 py-3',
          },
          lg: {
            base: 'px-4 py-3',
          },
          md: {
            base: 'px-3 py-2',
          },
        },
      },
    },
    select: {
      slots: {
        base: 'group-[.opened]:ring-primary group-[.opened]:ring-2 group-focus-within:ring-2 group-focus-within:ring-primary',
      },
      variants: {
        size: {
          xl: {
            base: 'px-4 py-3',
            item: 'text-sm',
          },
          lg: {
            base: 'px-4 py-3',
          },
          md: {
            base: 'px-3 py-3',
            item: 'py-3 px-2',
          },
        },
      },
    },
    selectMenu: {
      slots: {
        base: 'group-[.opened]:ring-primary group-[.opened]:ring-2 group-focus-within:ring-2 group-focus-within:ring-primary relative',
      },
      variants: {
        size: {
          xl: {
            base: 'px-4 py-3',
            item: 'text-sm',
          },
          lg: {
            base: 'px-4 py-3',
          },
          md: {
            base: 'px-3 py-3',
            item: 'py-2 px-2',
          },
        },
      },
    },
    dropdownMenu: {
      variants: {
        size: {
          lg: {
            label: 'px-3',
            item: 'p-3',
          },
        },
      },
    },
  },
});
