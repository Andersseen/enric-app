import { ChangeDetectionStrategy, Component, computed, inject, input } from '@angular/core';
import {
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonContent,
  IonIcon,
  IonButton,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { caretBack, caretForward } from 'ionicons/icons';
import { Router } from '@angular/router';

import { StepId } from '@data/steps';
import ActionsStore from '@service/actions-store';

@Component({
  selector: 'app-step-panel',
  imports: [
    IonHeader,
    IonTitle,
    IonToolbar,
    IonButtons,
    IonContent,
    IonIcon,
    IonButton,
  ],
  template: `
    <section id="page" class="ion-page flex flex-col gap-4">
      <ion-header class="shadow-sm">
        <ion-toolbar class="flex py-3 min-h-20 --background: transperent">
          <!-- Las dos flechas ocupan siempre su sitio (se ocultan, no se quitan)
               para que el título no salte de un paso a otro -->
          <ion-buttons slot="start" class="cursor-pointer ml-2">
            <ion-button
              (click)="goBack()"
              shape="round"
              class="w-16 h-16 bg-surface-variant/50 rounded-full"
              size="large"
              [class.invisible]="!currentStateStep().prev"
              [disabled]="!currentStateStep().prev"
              [attr.aria-hidden]="!currentStateStep().prev"
            >
              <ion-icon slot="icon-only" name="caret-back" class="text-3xl"></ion-icon>
            </ion-button>
          </ion-buttons>
          <ion-title class="text-center text-2xl font-bold tracking-wide">{{ title() }}</ion-title>
          <ion-buttons slot="end" class="cursor-pointer mr-2">
            <ion-button
              (click)="goForward()"
              shape="round"
              size="large"
              class="w-16 h-16 bg-surface-variant/50 rounded-full"
              [class.invisible]="!showForward()"
              [disabled]="!showForward()"
              [attr.aria-hidden]="!showForward()"
            >
              <ion-icon slot="icon-only" name="caret-forward" class="text-3xl"></ion-icon>
            </ion-button>
          </ion-buttons>
        </ion-toolbar>
      </ion-header>
      <ion-content>
        <ng-content />
      </ion-content>
    </section>
  `,
  styles: `
    .sc-ion-buttons-md-s .button-has-icon-only.button-clear {
      width: 4rem;
      height: 3rem;
    }
  `,
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export default class StepPanel {
  #store = inject(ActionsStore);
  #router = inject(Router);

  currentStateStep = computed(() => this.#store.currentStateStep());

  title = input<string>();

  canGoForward = input<boolean>();

  showForward = computed(() => !!this.currentStateStep().next && !!this.canGoForward());

  basePath = input<string>('/home/action');

  constructor() {
    addIcons({ caretBack, caretForward });
  }

  goBack(): void {
    (document.activeElement as HTMLElement)?.blur();
    this.#router.navigate([this.basePath(), this.currentStateStep().prev]);
    this.#store.setCurrentStep(this.currentStateStep().prev as StepId);
  }

  goForward(): void {
    (document.activeElement as HTMLElement)?.blur();
    this.#router.navigate([this.basePath(), this.currentStateStep().next]);
    this.#store.setCurrentStep(this.currentStateStep().next as StepId);
  }
}
