import type { ComponentType } from 'react';

/**
 * Interactive pieces an article can ask for with <div data-widget="name"></div>.
 * To add one: import it from src/components/widgets/ and give it its name here.
 * A name that is not in this list leaves the empty div in the page.
 */
export const WIDGETS: Record<string, ComponentType> = {};
