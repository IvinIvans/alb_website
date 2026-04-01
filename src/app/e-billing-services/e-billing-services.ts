import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-e-billing-services',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, HttpClientModule, RouterLinkActive],
  templateUrl: './e-billing-services.html',
  styleUrls: ['./e-billing-services.css','../alb-web/alb-web.css','../alb-web/modal.css'],
})
export class EBillingServices {
  //-------------------------------------
  // MODALS
  //-------------------------------------

  allowNumbersOnly(event: KeyboardEvent) {
    const inputChar = event.key;
    if (!/^[0-9]$/.test(inputChar)) {
      event.preventDefault();
    }
  }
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

   constructor(private http: HttpClient) {}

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

  //---------------------------------
  // CONTACT US MODAL
  //----------------------------------
  contactData: any = {
  name: '',
  email: '',
  phone: '',
  message: ''
};

openContactModal() {
  const modalElement = document.getElementById('contactModal');
  if (modalElement) {
    const modal = new (window as any).bootstrap.Modal(modalElement);
    modal.show();
  }
}

submitContact(form: NgForm) {
  if (form.invalid) return;

  this.http.post('http://localhost:3000/contact', this.contactData)
    .subscribe({
      next: () => {
        alert("Message sent!");
        form.resetForm();
        this.hideModal('contactModal');
      },
      error: () => {
        alert("Something went wrong!");
      }
    });
}


}
