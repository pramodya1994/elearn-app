using eLearningSite.Models;
using System;
using System.Collections.Generic;
using System.Linq;
using System.Web;
using System.Web.Mvc;

namespace eLearningSite.Controllers
{
    public class HomeController : Controller
    {
        public ActionResult Index()
        {
            ViewBag.Title = "Home Page";
            return View();
        }


        public ActionResult Register()
        {
            return View("Register",User);
        }


        //login controller
        [HttpPost]
        public JsonResult Login(LoginData d)
        {
            using (eLearnDBEntities entities = new eLearnDBEntities())
            {
                //Console.Write(d.ToString());
                //Console.Read();
                var successor = entities.Users.Where(s => s.UserID.Equals(d.UserName) && s.Password.Equals(d.Password)).FirstOrDefault();
                //Console.Write(user.ToString());
                return new JsonResult { Data = successor, JsonRequestBehavior = JsonRequestBehavior.AllowGet };
            }
        }
    }

    
}
