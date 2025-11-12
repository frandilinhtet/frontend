var app = angular.module('cloudApp', ['ngRoute']);

app.config(function($routeProvider) {
  $routeProvider
    .when('/', {
      templateUrl: 'views/home.html',
      controller: 'HomeController'
    })
    .when('/services', {
      templateUrl: 'views/services.html',
      controller: 'ServicesController'
    })
    .when('/about', {
      templateUrl: 'views/about.html',
      controller: 'AboutController'
    })
    .when('/contact', {
      templateUrl: 'views/contact.html',
      controller: 'ContactController'
    })
    .otherwise({ redirectTo: '/' });
});

app.controller('HomeController', function($scope) {
  $scope.title = "Empowering Your Cloud Journey";
  $scope.subtitle = "Scalable, Secure, and Managed Cloud Infrastructure with Expert DevOps Support.";
});

app.controller('ServicesController', function($scope) {
  $scope.services = [
    {
      title: "Cloud Hosting",
      desc: "High-performance, scalable hosting across AWS, Azure, and Google Cloud.",
      icon: "☁️"
    },
    {
      title: "SaaS Development",
      desc: "We build and deploy enterprise-grade SaaS platforms tailored to your business.",
      icon: "💻"
    },
    {
      title: "Cloud Infrastructure Management",
      desc: "Automated provisioning, scaling, and monitoring to keep your cloud CloudX.",
      icon: "⚙️"
    },
    {
      title: "DevOps as a Service",
      desc: "CI/CD pipelines, observability, and cost optimization by certified engineers.",
      icon: "🚀"
    }
  ];
});

app.controller('AboutController', function($scope) {
  $scope.about = "CloudX provides cloud-native consulting, DevOps automation, and SaaS development for businesses of all sizes. We specialize in AWS, Kubernetes, and Infrastructure as Code to help organizations scale securely and efficiently.";
});

app.controller('ContactController', function($scope) {
  $scope.submitForm = function() {
    alert("Thank you for contacting CloudX! We'll get back to you shortly.");
  };
});
