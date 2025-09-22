var app = angular.module('MyApp', ['ngMaterial', 'ngMessages']); //extending from previously created angular module in the previous part.

app.controller('registerController', function ($scope, LoginService) { //inject LoginService.

    $scope.registerData = {
        UserName: '',
        Password: '',
        UserType: '',
        FirstName: '',
        LastName: '',
        Country: '',
        Email:''
    };


    $scope.register = function () {
        //$scope.Submitted = true;
        //if ($scope.IsFormValid) {
        LoginService.GetUser($scope.registerData).then(function (d) {
                if (d.data == 1) {
                    //$scope.IsLoggedIn = true;
                    alert(d.data +' : success');
                }
                else {
                    alert(d);
                }
            });
        
    }
})

app.factory('LoginService', function ($http) { // created a factory which is a popular way to create & configure services.
    var fac = {};
    fac.GetUser = function (d) {
        return $http({
            url: '/User/Register',
            method: 'POST',
            data: JSON.stringify(d),
            headers: { 'content-type': 'application/json' }
        });
    }
    return fac;
})

