import { Component, OnInit } from '@angular/core';
import { CommonModule } from '@angular/common';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { FormsModule, NgForm } from '@angular/forms';

import { RouterLink, RouterLinkActive } from '@angular/router'; 

@Component({
  selector: 'app-alb-web',
  standalone: true,
  imports: [CommonModule, HttpClientModule, FormsModule, RouterLink, RouterLinkActive],
  templateUrl: './alb-web.html',
  styleUrls: ['./alb-web.css'],
})
export class AlbWeb implements OnInit {

  constructor(private http: HttpClient) {}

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

  
  formSubmitAttempt = false;

scheduleDemo(form: any) {
  this.formSubmitAttempt = true;

  if (form.invalid) {
    // Form is invalid, show error message
    return;
  }

  // If form is valid, proceed with scheduling
  console.log('Demo scheduled successfully', this.demoFormData);
  alert('Demo scheduled successfully!');

  // Reset form and submit attempt flag if needed
  form.resetForm();
  this.formSubmitAttempt = false;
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

  // -------------------------------
  // TESTIMONIAL SLIDER
  // -------------------------------
  currentTestimonialIndex: number = 0;
  totalTestimonials: number = 3;
  sliderInterval: any;

  ngOnInit(): void {
    this.startAutoSlider();
  }

  startAutoSlider() {
    this.sliderInterval = setInterval(() => {
      this.currentTestimonialIndex++;
      if (this.currentTestimonialIndex >= this.totalTestimonials) {
        this.currentTestimonialIndex = 0;
      }
    }, 4000);
  }

  changeTestimonial(index: number) {
    this.currentTestimonialIndex = index;
  }

  // -------------------------------
  // FAQ TOGGLE
  // -------------------------------
  activeIndex: number | null = null;
  toggleFAQ(index: number) {
    this.activeIndex = this.activeIndex === index ? null : index;
  }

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
  goToContact() { window.location.href = "https://www.accuratelegalbilling.com/contact"; }
  goToPrivacyPolicy() { window.location.href = "https://www.accuratelegalbilling.com/Privacy-Policy"; }
  goToTermsOfUse() { window.location.href = "https://www.accuratelegalbilling.com/Terms-of-Use"; }
  goToSiteMap() { window.location.href = "https://www.accuratelegalbilling.com/sitemap"; }

  // -------------------------------
  // AWARD LINKS
  // -------------------------------
  goToArtificialIntelligenceAward() { window.location.href = "https://artificial-intelligence.cfotechoutlook.com/vendor/accurate-legal-billing-no-more-reduction-in-legal-billing-cid-747-mid-76.html"; }
  goToLedesAward() { window.location.href = "https://ledes.org/"; }
  goToCapterraAward() { window.location.href = "https://www.capterra.com/p/182933/Accurate-Legal-Billing/"; }
}