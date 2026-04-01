import { Routes } from '@angular/router';

export const routes: Routes = [
  {
    path: '',
    loadComponent: () =>
      import('./alb-web/alb-web').then(m => m.AlbWeb)
  },
  {
    path: 'why-alb',
    loadComponent: () =>
      import('./why-alb/why-alb').then(m => m.WhyAlb)
  },
  {
    path: 'law-firm-roi',
    loadComponent: () =>
      import('./law-firm-roi/law-firm-roi').then(m => m.LawFirmRoi)
  },
  {
    path: 'leadership',
    loadComponent: () =>
      import('./leadership/leadership').then(m => m.Leadership)
  },
  {
    path: 'partners',
    loadComponent: () =>
      import('./partners/partners').then(m => m.Partners)
  },
  {
    path: 'e_billing_services',
    loadComponent: () =>
      import('./e-billing-services/e-billing-services').then(m => m.EBillingServices)
  },
  {
    path: 'billing_guidelines',
    loadComponent: () =>
      import('./billing-guidelines/billing-guidelines').then(m => m.BillingGuidelines)
  },
  {
    path: 'consulting_service',
    loadComponent: () =>
      import('./consulting-service/consulting-service').then(m => m.ConsultingService)
  },
  {
    path: 'iim',
    loadComponent: () =>
      import('./iim/iim').then(m => m.Iim)
  },
  {
    path: 'training',
    loadComponent: () =>
      import('./training/training').then(m => m.Training)
  },
  {
    path: 'alb1.0',
    loadComponent: () =>
      import('./alb1.0/alb1.0').then(m => m.Alb10)
  },
  {
    path: 'alb2.0',
    loadComponent: () =>
      import('./alb2.0/alb2.0').then(m => m.Alb20)
  },  
  {
    path: 'albhub',
    loadComponent: () =>
      import('./albhub/albhub').then(m => m.Albhub)
  }, 
  {
    path: 'careers',
    loadComponent: () =>
      import('./careers/careers').then(m => m.Careers)
  },
  {
    path: 'contact',
    loadComponent: () =>
      import('./contact/contact').then(m => m.Contact)
  }, 
  {
    path: 'policy',
    loadComponent: () =>
      import('./policy/policy').then(m => m.Policy)
  },
  {
    path: 'terms',
    loadComponent: () =>
      import('./terms/terms').then(m => m.Terms)
  },
  {
    path: 'map',
    loadComponent: () =>
      import('./map/map').then(m => m.Map)
  },
];
