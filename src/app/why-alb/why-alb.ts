//------------------------------------------------------------------------
import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { Router } from '@angular/router';

@Component({
  selector: 'app-why-alb',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, HttpClientModule, RouterLinkActive],
  templateUrl: './why-alb.html',
  styleUrls: ['./why-alb.css','../alb-web/alb-web.css'],
})
export class WhyAlb {

  

  constructor(private http: HttpClient, private router: Router) {}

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
  goToEBillingServices() {this.router.navigate(['/e-billing-services']);}
  goToBillingGuidelines() { window.location.href = "https://www.accuratelegalbilling.com/billing-guidelines"; }
  goToConsultingService() { window.location.href = "https://www.accuratelegalbilling.com/consulting-service"; }
  goToImplementationintegration() { window.location.href = "https://www.accuratelegalbilling.com/implementation-integration-and-migration"; }
  goToebillingtraining() { window.location.href = "https://www.accuratelegalbilling.com/ebilling-training"; }


  scrollToTop() {
  window.scrollTo(0, 0);
  // Or for a smooth effect:
  // window.scrollTo({ top: 0, behavior: 'smooth' });
}
  //-------------------------------------
  // Modals
  //-------------------------------------
  // -------------------------------
  // HELPER: MARK ALL FIELDS AS TOUCHED
  // -------------------------------
  markAllFieldsTouched(form: NgForm) {
    Object.keys(form.controls).forEach(field => {
      const control = form.controls[field];
      control.markAsTouched({ onlySelf: true });
    });
  }

  // -------------------------------
  // FORM DATA
  // -------------------------------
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

  // -------------------------------
  // MODAL FUNCTIONS
  // -------------------------------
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

  // -------------------------------
  // SCHEDULE DEMO
  // -------------------------------

  formSubmitAttempt: boolean = false;
scheduleDemo(form: NgForm) {
  this.formSubmitAttempt = true;

  if (form.invalid) {
    return;
  }

  this.http.post('http://localhost:3000/schedule-demo', this.demoFormData)
    .subscribe({
      next: (res) => {
        console.log('Demo scheduled successfully', res);
        alert('Demo scheduled successfully!');

        form.resetForm();
        this.formSubmitAttempt = false;

        this.hideModal('demoModal'); // ✅ CLOSE MODAL
      },
      error: (err) => {
        console.error('Error scheduling demo', err);
        alert('Failed to schedule demo');
      }
    });
}

  // -------------------------------
  // REQUEST PRICING
  // -------------------------------
  
  requestPricing(form: NgForm) {
    
    if (form.invalid) {
      this.markAllFieldsTouched(form);
      return;
    }

    this.http.post('http://localhost:3000/request-pricing', this.pricingFormData)
      .subscribe({
        next: (res) => {
          console.log("Pricing request submitted", res);
          alert("Pricing request submitted successfully!");
          this.resetPricingForm();
          form.resetForm();
          this.hideModal('pricingModal');
        },
        error: (err) => {
          console.error("Error saving pricing request", err);
        }
      });
  }

  // -------------------------------
  // RESET FORMS
  // -------------------------------
  resetDemoForm() {
    this.demoFormData = {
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
  }

  resetPricingForm() {
    this.pricingFormData = {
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
  }

  // -------------------------------
  // ONLY NUMBERS FOR PHONE
  // -------------------------------
  allowNumbersOnly(event: KeyboardEvent) {
    const inputChar = event.key;
    if (!/^[0-9]$/.test(inputChar)) {
      event.preventDefault();
    }
  }

  


 

}