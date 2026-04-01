import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';

@Component({
  selector: 'app-leadership',
  standalone: true,
  imports: [CommonModule, RouterLink, FormsModule, HttpClientModule, RouterLinkActive],
  templateUrl: './leadership.html',
  styleUrls: ['./leadership.css','../alb-web/alb-web.css','../alb-web/modal.css'],
})
export class Leadership {
  

  //--------------hero-------------------
activeCategory: string = 'board';
selectedMember: any = null;

// 🧠 DATA
boardMembers = [
  {
    name: 'Andre Wouansi',
    role: 'Founder & CEO',
    image: 'assets/someone.jpg',
    bio: 'Leads the company with a focus on innovation and growth.'
  },
  {
    name: 'Ryan Amarone, CPA',
    role: 'CFO',
    image: 'assets/somegirl2.jpg',
    bio: 'Handles financial strategy and planning.'
  },
  {
    name: 'Coming Soon',
    role: 'CTO',
    image: 'assets/somegirl2.jpg',
    bio: 'Handles financial strategy and planning.'
  },
  {
    name: 'Coming Soon',
    role: 'GC',
    image: 'assets/board2.jpg',
    bio: 'Handles financial strategy and planning.'
  }
];

advisoryMembers = [
  {
    name: 'Steve Richards',
    role: 'Director of Claims and Litigation\nCoca-Cola Consolidated Inc',
    image: 'assets/someone.jpg',
    bio: 'Expert in legal compliance and regulations.'
  },
  {
    name: 'Thomas R Sweet',
    role: 'Managing Director and CEO',
    image: 'assets/advisor2.jpg',
    bio: 'Helps with scaling and business strategy.'
  },
  {
    name: 'Patrick Ryan',
    role: 'Senior Attorney',
    image: 'assets/advisor1.jpg',
    bio: 'Expert in legal compliance and regulations.'
  },
  {
    name: 'Krishna Badireddy',
    role: 'Founder & Director',
    image: 'assets/advisor1.jpg',
    bio: 'Expert in legal compliance and regulations.'
  }
];

business_service= [
  {
    name: 'Varun C',
    role: 'Senior Manager - Human Resources',
    image: 'assets/advisor1.jpg',
    bio: 'Expert in legal compliance and regulations.'
  },
  {
    name: 'Michael Verdecchia',
    role: 'Sales Director, Toronto, Canada',
    image: 'assets/advisor2.jpg',
    bio: 'Helps with scaling and business strategy.'
  },
  {
    name: 'Sudheer Krishnan',
    role: 'Client Relations Manager',
    image: 'assets/someone.jpg',
    bio: 'Provides insights on tech innovation.'
  },
  {
    name: 'Abel Veredas',
    role: 'Sales Director, London, UK',
    image: 'assets/advisor3.jpg',
    bio: 'Provides insights on tech innovation.'
  },
  {
    name: 'Brian Matthews',
    role: 'Law Firms Success & Growth Director',
    image: 'assets/advisor3.jpg',
    bio: 'Provides insights on tech innovation.'
  },
  {
    name: 'Jayanthi Sukumaran',
    role: 'Asst. Manager - E-Billing Compliance',
    image: 'assets/somegirl2.jpg',
    bio: 'Provides insights on tech innovation.'
  },
  {
    name: 'Mohankumar Nath',
    role: 'Senior Operations Manager',
    image: 'assets/advisor3.jpg',
    bio: 'Provides insights on tech innovation.'
  }
];

// ✅ SINGLE getter (handles all categories)
get members() {
  if (this.activeCategory === 'board') {
    return this.boardMembers;
  } 
  else if (this.activeCategory === 'advisory') {
    return this.advisoryMembers;
  } 
  else if (this.activeCategory === 'business_service') {
    return this.business_service;
  }

  return [];
}


  // 🖱️ Hover switch
  setCategory(cat: string) {
    this.activeCategory = cat;
  }

  openModal(member: any) {
    this.selectedMember = member;
  }

  closeModal() {
    this.selectedMember = null;
  }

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


