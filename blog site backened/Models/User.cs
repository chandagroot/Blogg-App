namespace blog_site_backened.Models
{
    public class User
    {
        public int Id { get; set; }
        public string Name { get; set; }
        public string Email { get; set; }
        public string Password { get; set; }
        public int Age { get; set; }
        public string Bio { get; set; }
        public string ProfileImage { get; set; }
    }
}
