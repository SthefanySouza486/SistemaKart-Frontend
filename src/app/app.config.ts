import { ApplicationConfig, importProvidersFrom } from '@angular/core';
import { provideRouter } from '@angular/router';
import { provideAnimationsAsync } from '@angular/platform-browser/animations/async';
import { provideHttpClient } from '@angular/common/http';

import { routes } from './app.routes';

import { 
  LucideAngularModule, LogOut, Mail, Lock, Phone, UserCog, Calendar, Clock, 
  Users, Flag, AlertCircle, CreditCard, CheckCircle, XCircle, Trash2, 
  ArrowLeft, Copy, Smartphone, List, CalendarPlus, DollarSign, User, Info
} from 'lucide-angular';

export const appConfig: ApplicationConfig = {
  providers: [
    provideRouter(routes),

    provideHttpClient(),

    provideAnimationsAsync(),

    importProvidersFrom(
      LucideAngularModule.pick({ 
        LogOut, Mail, Lock, Phone, UserCog, Calendar, Clock, Users, Flag,
        AlertCircle, CreditCard, CheckCircle, XCircle, Trash2, ArrowLeft,
        Copy, Smartphone, List, CalendarPlus, DollarSign, User, Info
      })
    )
  ]
};
