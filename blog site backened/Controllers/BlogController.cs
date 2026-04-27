using blog_site_backened.Models;
using Microsoft.AspNetCore.Mvc;

namespace blog_site_backened.Controllers
{
    [ApiController]
    [Route("api/[controller]")]
    public class BlogController : ControllerBase
    {
        private readonly AppDbContext _context;

        public BlogController(AppDbContext context)
        {
            _context = context;
        }

        [HttpGet]
        public IActionResult GetBlogs()
        {
            var blogs = _context.Blogs
                .Select(b => new
                {
                    b.Id,
                    b.Title,
                    b.Content,
                    b.Likes,
                    b.ImageUrl,
                    Comments = _context.Comments.Where(c => c.BlogId == b.Id).ToList()
                })
                .ToList();

            return Ok(blogs);
        }

        [HttpGet("feed/{id}")]
        public IActionResult GetFeedBlogs(int id)
        {
            var blogs = _context.Blogs
                .Where(b => b.UserId != id)
                .Select(b => new
                {
                    b.Id,
                    b.Title,
                    b.Content,
                    b.Likes,
                    b.ImageUrl,
                    b.UserId,
                    Comments = _context.Comments.Where(c => c.BlogId == b.Id).ToList()
                })
                .ToList();

            return Ok(blogs);
        }

        [HttpPost]
        public IActionResult CreateBlog(Blog blog)
        {
            _context.Blogs.Add(blog);
            _context.SaveChanges();
            return Ok("Blog Created");
        }

        [HttpPost("{id}/like/{userId}")]
        public IActionResult LikeBlog(int id, int userId)
        {
            var blog = _context.Blogs.FirstOrDefault(x => x.Id == id);

            if (blog == null)
                return NotFound();

            var existingLike = _context.Likes
                .FirstOrDefault(x => x.BlogId == id && x.UserId == userId);

            if (existingLike != null)
            {
                _context.Likes.Remove(existingLike);
                blog.Likes -= 1;
            }
            else
            {
                var like = new Like
                {
                    BlogId = id,
                    UserId = userId
                };

                _context.Likes.Add(like);
                blog.Likes += 1;
            }

            _context.SaveChanges();
            return Ok(blog);
        }

        [HttpPost("{id}/comment")]
        public IActionResult AddComment(int id, Comment comment)
        {
            var blog = _context.Blogs.FirstOrDefault(x => x.Id == id);

            if (blog == null)
                return NotFound();

            comment.BlogId = id;

            _context.Comments.Add(comment);
            _context.SaveChanges();

            return Ok(comment);
        }

        [HttpDelete("comment/{commentId}")]
        public IActionResult DeleteComment(int commentId)
        {
            var comment = _context.Comments.FirstOrDefault(c => c.Id == commentId);

            if (comment == null)
                return NotFound();

            _context.Comments.Remove(comment);
            _context.SaveChanges();

            return Ok("Comment Deleted");
        }

        [HttpGet("user/{userId}")]
        public IActionResult GetUserBlogs(int userId)
        {
            var blogs = _context.Blogs
                .Where(x => x.UserId == userId)
                .Select(b => new
                {
                    b.Id,
                    b.Title,
                    b.Content,
                    b.Likes,
                    b.ImageUrl,
                    b.UserId,
                    Comments = _context.Comments.Where(c => c.BlogId == b.Id).ToList()
                })
                .ToList();

            return Ok(blogs);
        }

        [HttpGet("other/{userId}")]
        public IActionResult GetOtherBlogs(int userId)
        {
            var blogs = _context.Blogs
                .Where(x => x.UserId != userId)
                .ToList();

            return Ok(blogs);
        }

        [HttpGet("details/{id}")]
        public IActionResult GetBlogById(int id)
        {
            var blog = _context.Blogs
                .Where(b => b.Id == id)
                .Select(b => new
                {
                    b.Id,
                    b.Title,
                    b.Content,
                    b.ImageUrl,
                    Likes = b.Likes,
                    Comments = _context.Comments.Where(c => c.BlogId == b.Id).ToList()
                })
                .FirstOrDefault();

            if (blog == null)
                return NotFound();

            return Ok(blog);
        }

        [HttpDelete("{id}")]
        public IActionResult DeleteBlog(int id)
        {
            var blog = _context.Blogs.Find(id);

            if (blog == null)
                return NotFound();

            _context.Blogs.Remove(blog);
            _context.SaveChanges();

            return Ok();
        }
        [HttpPut("{id}")]
        public IActionResult UpdateBlog(int id, Blog updatedBlog)
        {
            var blog = _context.Blogs.FirstOrDefault(x => x.Id == id);

            if (blog == null)
                return NotFound();

            blog.Title = updatedBlog.Title;
            blog.Content = updatedBlog.Content;
            blog.ImageUrl = updatedBlog.ImageUrl;

            _context.SaveChanges();

            return Ok(blog);
        }
    }
}