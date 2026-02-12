import { ImpressionTrackerOptions } from '../types';

export class ImpressionTracker {
  private observer: IntersectionObserver | null = null;
  private timer: ReturnType<typeof setTimeout> | null = null;
  private element: HTMLElement | null = null;
  private hasTracked: boolean = false;
  private options: ImpressionTrackerOptions;

  constructor(options: ImpressionTrackerOptions) {
    this.options = options;
  }

  /**
   * Start tracking impressions for the given element
   */
  start(element: HTMLElement): void {
    if (this.hasTracked) {
      return; // Already tracked, don't track again
    }

    this.element = element;
    this.setupIntersectionObserver();
  }

  /**
   * Stop tracking and cleanup
   */
  stop(): void {
    this.clearTimer();
    if (this.observer) {
      this.observer.disconnect();
      this.observer = null;
    }
    this.element = null;
  }

  /**
   * Setup Intersection Observer to track visibility
   */
  private setupIntersectionObserver(): void {
    if (!this.element || typeof IntersectionObserver === 'undefined') {
      return;
    }

    this.observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting && entry.intersectionRatio >= this.options.threshold / 100) {
            // Element is 50%+ visible, start timer
            this.startTimer();
          } else {
            // Element is not 50% visible, clear timer
            this.clearTimer();
          }
        });
      },
      {
        threshold: [0, this.options.threshold / 100, 1],
      }
    );

    this.observer.observe(this.element);
  }

  /**
   * Start the impression timer
   */
  private startTimer(): void {
    if (this.timer || this.hasTracked) {
      return;
    }

    this.timer = setTimeout(() => {
      this.trackImpression();
    }, this.options.duration);
  }

  /**
   * Clear the impression timer
   */
  private clearTimer(): void {
    if (this.timer) {
      clearTimeout(this.timer);
      this.timer = null;
    }
  }

  /**
   * Track the impression
   */
  private trackImpression(): void {
    if (this.hasTracked) {
      return;
    }

    this.hasTracked = true;
    this.clearTimer();
    this.stop();

    // Fire impression callback
    this.options.onImpression();
  }

  /**
   * Check if impression has been tracked
   */
  isTracked(): boolean {
    return this.hasTracked;
  }
}
