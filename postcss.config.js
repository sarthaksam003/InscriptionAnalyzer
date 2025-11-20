import prefixSelector from 'postcss-prefix-selector';

export default {
  plugins: [
    prefixSelector({
      prefix: '.ux4g-scope',
      transform(prefix, selector, prefixedSelector) {
        // Skip keyframes and html/body-level rules
        if (selector.startsWith('html') || selector.startsWith('body')) {
          return `${selector}, ${prefix} ${selector}`;
        }
        return prefixedSelector;
      },
    }),
  ],
};
