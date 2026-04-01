import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterLink, RouterLinkActive } from '@angular/router';
import { FormsModule, NgForm } from '@angular/forms';
import { HttpClient, HttpClientModule } from '@angular/common/http';
import { AfterViewInit, ViewChild, ElementRef } from '@angular/core';
import { Chart } from 'chart.js/auto';

@Component({
  selector: 'app-law-firm-roi',
  imports: [CommonModule, RouterLink, FormsModule, HttpClientModule, RouterLinkActive],
  templateUrl: './law-firm-roi.html',
  styleUrls: ['./law-firm-roi.css', '../alb-web/alb-web.css','../alb-web/modal.css']
})
export class LawFirmRoi implements AfterViewInit {
  @ViewChild('roiChart') chartRef!: ElementRef;
  constructor(private http: HttpClient) {}

  ngAfterViewInit() {
  this.createChart();     // create first
  this.calculateROI();    // then calculate
}

createChart() {
  // Destroy old chart if it exists (prevents duplicate charts)
  if (this.chart) {
    this.chart.destroy();
  }

  const ctx = this.chartRef.nativeElement;

  this.chart = new Chart(ctx, {
    type: 'bar',
    data: {
      labels: [
        "Month 1","Month 2","Month 3","Month 4",
        "Month 5","Month 6","Month 7","Month 8",
        "Month 9","Month 10","Month 11","Month 12"
      ],
      datasets: [{
        label: 'Revenue Increase',
        data: this.chartData,
        backgroundColor: '#00a8b5'
      }]
    },
    options: {
      responsive: true,
      animation: {
        duration: 1000
      },
      plugins: {
        legend: { display: false }
      }
    }
  });
}

updateChart() {
  if (this.chart) {
    this.chart.data.datasets[0].data = this.chartData;
    this.chart.update();
  }
}

  // -------------------------------
// ROI CALCULATOR
// -------------------------------

roiData = {
  partners: 15,
  rate: 700,
  prebillTime: 2,
  appealTime: 2,
  monthlyBilling: 250000,
  reduction: 15
};

monthlyIncrease = 0;
annualIncrease = 0;
chartData: number[] = [];
chart: any;

// -------------------------------
// CALCULATE ROI
// -------------------------------
calculateROI() {

  const timeSaved =
    (this.roiData.prebillTime + this.roiData.appealTime) *
    this.roiData.partners * 20;

  const valueRecovered = timeSaved * this.roiData.rate;

  const complianceGain =
    this.roiData.monthlyBilling * (this.roiData.reduction / 100);

  this.monthlyIncrease = valueRecovered + complianceGain;
  this.annualIncrease = this.monthlyIncrease * 12;

  // generate graph values
  this.chartData = [];
  for (let i = 1; i <= 12; i++) {
    this.chartData.push(this.monthlyIncrease * i);
  }

  this.updateChart();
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

  
  formSubmitAttempt = false;

scheduleDemo(form: NgForm) {
  this.formSubmitAttempt = true;

  if (form.invalid) {
    this.markAllFieldsTouched(form);
    return;
  }

  this.http.post('http://localhost:3000/schedule-demo', this.demoFormData)
    .subscribe({
      next: (res) => {
        console.log("Demo scheduled", res);
        alert("Demo scheduled successfully!");

        this.resetDemoForm();
        form.resetForm();
        this.formSubmitAttempt = false;
        this.hideModal('demoModal');
      },
      error: (err) => {
        console.error("Error saving demo", err);
        alert("Something went wrong!");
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
