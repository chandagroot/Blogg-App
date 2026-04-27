using Microsoft.AspNetCore.Mvc;
using blog_site_backened.Models;
using System.Linq;

namespace blog_site_backened.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class AuthController : ControllerBase
    {
        private readonly AppDbContext _context;

        public AuthController(AppDbContext context)
        {
            _context = context;
        }

        [HttpPost("signup")]
        public IActionResult Signup(User user)
        {
            _context.Users.Add(user);
            _context.SaveChanges();
            return Ok("User Registered");
        }

        [HttpPost("login")]
        public IActionResult Login(LoginDto user)
        {
            var existingUser = _context.Users
                .FirstOrDefault(x => x.Email.Trim() == user.Email.Trim());

            if (existingUser == null)
            {
                return BadRequest("Email not found");
            }

            if (existingUser.Password.Trim() != user.Password.Trim())
            {
                return BadRequest("Wrong password");
            }

            return Ok(existingUser);
        }
        [HttpGet("user/{id}")]
        public IActionResult GetUserById(int id)
        {
            var user = _context.Users.FirstOrDefault(x => x.Id == id);

            if (user == null)
                return NotFound();

            return Ok(user);
        }
        [HttpPut("user/{id}")]
        public IActionResult UpdateUser(int id, User updatedUser)
        {
            var user = _context.Users.FirstOrDefault(x => x.Id == id);

            if (user == null)
                return NotFound();

            user.Name = updatedUser.Name;
            user.Email = updatedUser.Email;
            user.Age = updatedUser.Age;
            user.Bio = updatedUser.Bio;
            user.ProfileImage = updatedUser.ProfileImage;

            _context.SaveChanges();

            return Ok(user);
        }

    }
}