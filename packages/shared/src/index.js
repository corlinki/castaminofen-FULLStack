"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.SUBSCRIPTION_PLANS = exports.ContentStatus = exports.API_PREFIX = exports.SLEEP_TIMER_OPTIONS = exports.PLAYBACK_SPEEDS = void 0;
exports.PLAYBACK_SPEEDS = [0.75, 1, 1.25, 1.5, 1.75, 2];
exports.SLEEP_TIMER_OPTIONS = [5, 10, 15, 20, 30, 45, 60];
exports.API_PREFIX = '/api/v1';
var ContentStatus;
(function (ContentStatus) {
    ContentStatus["DRAFT"] = "DRAFT";
    ContentStatus["PUBLISHED"] = "PUBLISHED";
})(ContentStatus || (exports.ContentStatus = ContentStatus = {}));
exports.SUBSCRIPTION_PLANS = {
    BASIC: { id: 'basic', name: 'Basic', price: 0, interval: 'month' },
    PREMIUM: { id: 'premium', name: 'Premium', price: 19900, interval: 'month' },
};
//# sourceMappingURL=index.js.map