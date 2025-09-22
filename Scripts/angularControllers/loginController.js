var app = angular.module('MyApp', []); //extending from previously created angular module in the previous part.

app.controller('loginController', function ($scope, LoginService) { //inject LoginService.

    $scope.LoginData = {
        UserName: '',
        Password: ''
    };


    $scope.login = function () {
        console.log($scope.registerData);
        LoginService.GetUser($scope.registerData).then(function (d) {
            if (d.data.UserName != null) {
                alert(d);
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
            url: '/Home/Login',
            method: 'POST',
            data: JSON.stringify(d),
            headers: { 'content-type': 'application/json' }
        });
    }
    return fac;
})

