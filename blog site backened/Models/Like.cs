namespace blog_site_backened.Models
{
    public class Like
    {
        public int Id { get; set; }
        public int UserId { get; set; }
        public int BlogId { get; set; }
    }
}
