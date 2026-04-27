using System.Text.Json.Serialization;
namespace blog_site_backened.Models
{
    public class Comment
    {
        public int Id { get; set; }
        public string Text { get; set; }

        public string UserName { get; set; }

        public int BlogId { get; set; }
        [JsonIgnore]
        public Blog? Blog { get; set; }
        
    }
}
