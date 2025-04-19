export default defineAppConfig({
  ui: {
    container: {
      base: 'w-full max-w-full mx-auto px-4 sm:px-6 lg:px-8',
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
        root: 'rounded-2xl',
      },
    },
    colors: {
      primary: 'virture',
    },
  },
});
