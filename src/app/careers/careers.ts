import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AfterViewInit,ElementRef, QueryList, ViewChildren,HostListener } from '@angular/core';

@Component({
  selector: 'app-careers',
  imports: [CommonModule, RouterLink, FormsModule, HttpClientModule, RouterLinkActive],
  templateUrl: './careers.html',
  styleUrls: ['./careers.css','../alb-web/alb-web.css','../alb-web/modal.css']
})
export class Careers {
  activeIndex: number | null = null;

toggleJob(index: number): void {
  this.activeIndex = this.activeIndex === index ? null : index;
}

selectedJob: any = null;

openApplyModal(job: any) {
  this.selectedJob = job;

  const modalElement = document.getElementById('applyModal');
  if (modalElement) {
    const modal = new (window as any).bootstrap.Modal(modalElement);
    modal.show();
  }
}

jobs = [
  {
    title: 'Director – Sales',
    desc:'As Regional Sales Director, you will partner with law firm C-suites to drive revenue and operational efficiency through ALB’s AI solutions. You will lead regional sales teams, shape go-to-market strategies, and deliver measurable business value by transforming traditional billing processes.',
    responsibilities: [
      'Develop and manage strong sales pipeline',
      'Lead client meetings, demos, and proposals',
      'Build relationships with senior executives',
      'Lead and mentor sales teams'
    ],
    requirements: [
      '10+ years in B2B SaaS sales',
      'Strong leadership experience',
      'Excellent communication skills'
    ],
    location: 'Remote (USA)'
  },
  {
    title: 'Inside Sales Representative',
    desc: 'Drive adoption of ALB SaaS platforms and manage full sales cycle from prospecting to closing deals.',
    responsibilities: [
      'Lead generation & prospecting',
      'Client presentations & demos',
      'Negotiation and closing deals',
      'Relationship management'
    ],
    requirements: [
      '2+ years SaaS sales experience',
      'Strong communication & negotiation skills'
    ],
    location: 'USA'
  },
  {
    title: 'Software Architect – Technology',
    desc: 'Lead technology strategy, architecture, and development of enterprise SaaS platforms.',
    responsibilities: [
      'Define technology roadmap',
      'Lead development teams',
      'Ensure security & scalability'
    ],
    requirements: [
      '12+ years experience',
      'Cloud & SaaS expertise'
    ],
    location: 'Kochi'
  },
  {
    title: 'Digital Marketing Lead',
    desc: 'Lead digital campaigns, SEO, and lead generation for US/UK markets.',
    responsibilities: [
      'SEO / SEM optimization',
      'Campaign management',
      'Content strategy'
    ],
    requirements: [],
    location: 'Kochi (Hybrid)'
  },
  {
    title: 'Associate – Appeals Analyst',
    desc: 'Analyze billing reductions and prepare appeals using legal billing guidelines.',
    responsibilities: [
      'Prepare appeal justifications',
      'Track outcomes',
      'Ensure compliance'
    ],
    requirements: [],
    location: 'Remote'
  }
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

}
