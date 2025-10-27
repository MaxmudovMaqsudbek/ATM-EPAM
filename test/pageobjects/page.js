import { browser } from '@wdio/globals'

/**
* main page object containing all methods, selectors and functionality
* that is shared across all page objects
*/
export default class Page {
    constructor() {
        this.url = browser.options.baseUrl;
    }

    open(path) {
        return browser.url(`${this.url}/${path}`);
    }
}
