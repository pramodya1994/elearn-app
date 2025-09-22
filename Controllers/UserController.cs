using eLearningSite.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace eLearningSite.Controllers
{
    public class UserController : Controller
    {

        
        //register controller
        [HttpPost]
        public JsonResult Register(registerData d)
        {
            using (eLearnDBEntities entities = new eLearnDBEntities())
            {
                entities.Users.Add(new User
                {
                    UserID = d.UserName,
                    Password = d.Password,
                    UserType = d.UserType,
                    FirstName = d.FirstName,
                    LastName = d.LastName,
                    Country = d.Country,
                    Email = d.Email
                });
                int n = entities.SaveChanges();
                return new JsonResult { Data = n };
            }
        }

       

    }
}