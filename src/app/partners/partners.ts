import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-partners',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, HttpClientModule, RouterLinkActive],
  templateUrl: './partners.html',
  styleUrls: ['./partners.css','../alb-web/alb-web.css','../alb-web/modal.css'],
})
export class Partners {

  services = [
  "Billing And Collections Experts",
  "LEDES Invoice Experts",
  "Billing Rate Update In The e-Billing Systems",
  "Matter Creation And Timekeepers’ Setup In e-Billing Systems",
  "Compliance With Client’s Billing Guidelines",
  "Track And Monitor Matter Budget",
  "Timekeepers’ Rates Tracker And Request For The Rate Increase",
  "Review And Prepare Timekeeper Rates (Including Annual Increases And Maturation)",
  "Invoice Aging Analysis And Follow With Firm Clients",
  "Monthly Reconciliation Of All Invoices",
  "Invoices Submission To: Tymetrix360, Ascent, doeLEGAL, Legalx, Legal Exchange, CounselLink, Collaborati, Legal Tracker, Passport, Onit, Brightflag, LSS, LBR, Stuart Maue, etc",
  "Legal Invoices Auditing Experts",
  "Expertise In Billblast And e-Billinghub",
  "Cloud-Based Platform"
];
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

  allowNumbersOnly(event: KeyboardEvent) {
    const inputChar = event.key;
    if (!/^[0-9]$/.test(inputChar)) {
      event.preventDefault();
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

}

