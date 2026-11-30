import {
  ChangeDetectionStrategy,
  Component,
  EventEmitter,
  Input,
  Output,
  inject,
} from '@angular/core';
import {
  IonHeader,
  IonTitle,
  IonToolbar,
  IonButtons,
  IonContent,
  IonIcon,
  IonButton,
  NavController,
} from '@ionic/angular';
import { addIcons } from 'ionicons';
import { caretBack, caretForward } from 'ionicons/icons';

@Component({
  selector: 'app-prevention-step-page',
  changeDetection: ChangeDetectionStrategy.OnPush,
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
        <ion-toolbar class="flex py-3 min-h-20">
          <ion-buttons slot="start" class="cursor-pointer ml-2">
            <ion-button
              (click)="goBack()"
              shape="round"
              size="large"
              class="w-16 h-16 bg-surface-variant/50 rounded-full"
            >
              <ion-icon slot="icon-only" name="caret-back" class="text-3xl"></ion-icon>
            </ion-button>
          </ion-buttons>
          <ion-title class="text-center text-lg font-bold">{{ title }}</ion-title>
          <!-- La flecha "siguiente" ocupa siempre su sitio para que el título no salte -->
          <ion-buttons slot="end" class="cursor-pointer mr-2">
            <ion-button
              (click)="nextClicked.emit()"
              shape="round"
              size="large"
              class="w-16 h-16 bg-surface-variant/50 rounded-full"
              [class.invisible]="!(showNext && canGoNext)"
              [disabled]="!(showNext && canGoNext)"
              [attr.aria-hidden]="!(showNext && canGoNext)"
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
})
export default class PreventionStepPage {
  @Input() title: string = '';
  @Input() showNext: boolean = false;
  @Input() canGoNext: boolean = true;
  @Output() nextClicked = new EventEmitter<void>();

  #navCtrl = inject(NavController);

  constructor() {
    addIcons({ caretBack, caretForward });
  }

  goBack() {
    this.#navCtrl.back();
  }
}
