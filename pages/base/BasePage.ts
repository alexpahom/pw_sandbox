import { expect, Page } from '@playwright/test';

export abstract class BasePage {
   constructor(protected readonly page: Page) {}

   abstract readonly path: string;

   protected abstract syncElements(): Promise<void>;
   
   protected get urlPattern(): RegExp {
      return new RegExp(this.escapedPath());
    }
    
   async goto(): Promise<this> {
      await this.page.goto(this.path);
      await this.assertReady();
      return this;
   }

   async assertReady(): Promise<this> {
      await expect(this.page).toHaveURL(this.urlPattern);
      await this.syncElements();
      return this;
   }

   private escapedPath(): string {
      return this.path.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
    }
}
