namespace blog_site_backened.Models
{
    public class Blog
    {
        public int Id { get; set; }
        public string Title { get; set; }
        public string Content { get; set; }
        public string ImageUrl { get; set; }
        public DateTime CreatedAt { get; set; } = DateTime.Now;
        public int UserId { get; set; }
        public int Likes { get; set; } = 0;
        public List<Comment>? Comments { get; set; }
    }
}
