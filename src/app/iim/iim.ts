import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AfterViewInit,ElementRef, QueryList, ViewChildren,HostListener } from '@angular/core';

@Component({
  selector: 'app-iim',
  imports: [CommonModule, RouterLink, FormsModule, HttpClientModule, RouterLinkActive],
  templateUrl: './iim.html',
  styleUrls: ['./iim.css','../alb-web/alb-web.css','../alb-web/modal.css']
})
export class Iim implements AfterViewInit {
  //-------------------------------------
  // MODALS
  //-------------------------------------
  openDemoModal() {
    const modalElement = document.getElementById('demoModal');
    if (modalElement) {
      const modal = new (window as any).bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  openPricingModal() {
    const modalElement = document.getElementById('pricingModal');
    if (modalElement) {
      const modal = new (window as any).bootstrap.Modal(modalElement);
      modal.show();
    }
  }

  hideModal(modalId: string) {
    const modalElement = document.getElementById(modalId);
    if (modalElement) {
      const modal = (window as any).bootstrap.Modal.getInstance(modalElement);
      if (modal) modal.hide();
    }
  }

  //-------------------------------------
  // FORM DATA
  //-------------------------------------
  demoFormData: any = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    hearAbout: '',
    demoDate: '',
    demoTime: '',
    terms: false
  };

  pricingFormData: any = {
    firstName: '',
    lastName: '',
    email: '',
    phone: '',
    company: '',
    hearAbout: '',
    billingReduction: '',
    attorneys: '',
    billingSystem: '',
    clientGuidelines: '',
    terms: false
  };

  //-------------------------------------
  // DEMO SUBMIT
  //-------------------------------------
  formSubmitAttempt = false;

  scheduleDemo(form: NgForm) {
    this.formSubmitAttempt = true;

    if (form.invalid) return;

    this.http.post('http://localhost:3000/schedule-demo', this.demoFormData)
      .subscribe({
        next: () => {
          alert("Demo scheduled!");
          form.resetForm();
          this.hideModal('demoModal');
        }
      });
  }

  //-------------------------------------
  // PRICING SUBMIT
  //-------------------------------------
  requestPricing(form: NgForm) {
    if (form.invalid) return;

    this.http.post('http://localhost:3000/request-pricing', this.pricingFormData)
      .subscribe({
        next: () => {
          alert("Pricing submitted!");
          form.resetForm();
          this.hideModal('pricingModal');
        }
      });
  }

    allowNumbersOnly(event: KeyboardEvent) {
    const inputChar = event.key;
    if (!/^[0-9]$/.test(inputChar)) {
      event.preventDefault();
    }
  }

   constructor(private http: HttpClient, private el: ElementRef) {}

  // -------------------------------
  // SOCIAL LINKS
  // -------------------------------
  goToFacebook() { window.location.href = "https://www.facebook.com/accuratelegalbilling"; }
  goToInstagram() { window.location.href = "https://www.instagram.com/accuratelegalbilling/"; }
  goToLinkedIn() { window.location.href = "https://www.linkedin.com/company/accurate-legal-billing/"; }
  goToThreads() { window.location.href = "https://x.com/acc_legal_bill"; }

    // -------------------------------
  // BUTTON LINKS
  // -------------------------------
  goToFreeDemo() { window.location.href = "https://www.accuratelegalbilling.com/schedule-a-demo"; }
  goToRequestPricing() { window.location.href = "https://www.accuratelegalbilling.com/RequestPricing"; }
  goToWhyALB() { window.location.href = "https://www.accuratelegalbilling.com/about"; }
  goToContact() { window.location.href = "https://www.accuratelegalbilling.com/contact"; }
  goToPrivacyPolicy() { window.location.href = "https://www.accuratelegalbilling.com/Privacy-Policy"; }
  goToTermsOfUse() { window.location.href = "https://www.accuratelegalbilling.com/Terms-of-Use"; }
  goToSiteMap() { window.location.href = "https://www.accuratelegalbilling.com/sitemap"; }

  // -------------------------------
  // SERVICE LINKS
  // -------------------------------
  goToEBillingServices() { window.location.href = "https://www.accuratelegalbilling.com/e-billing-services"; }
  goToBillingGuidelines() { window.location.href = "https://www.accuratelegalbilling.com/billing-guidelines"; }
  goToConsultingService() { window.location.href = "https://www.accuratelegalbilling.com/consulting-service"; }
  goToImplementationintegration() { window.location.href = "https://www.accuratelegalbilling.com/implementation-integration-and-migration"; }
  goToebillingtraining() { window.location.href = "https://www.accuratelegalbilling.com/ebilling-training"; }

  // -------------------------------
// SCROLL ANIMATION
// -------------------------------

ngAfterViewInit() {
  this.checkScroll();
}

@HostListener('window:scroll', [])
onScroll() {
  this.checkScroll();
}

checkScroll() {
  const cards = this.el.nativeElement.querySelectorAll('.service-card');

  cards.forEach((card: HTMLElement) => {
    const rect = card.getBoundingClientRect();

    if (rect.top < window.innerHeight - 100) {
      card.classList.add('show');
    }
  });
}
}
