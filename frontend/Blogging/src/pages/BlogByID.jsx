import { useEffect, useState } from "react";
import { commentBlogService, getBlogById, getBlogCommentService } from "../services/blogService.js";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";

const BlogByID = () => {
  const [data, setdata] = useState(null);
  const [loading, setloading] = useState(true);
  const [showcomments, setshowcomments] = useState(false);
  const [comment, setcomment] = useState("");
  const [blogComments, setblogComments] = useState([]);
  
  const { id } = useParams();

  async function getBlogsById() {
    try {
      const response = await getBlogById(id);
      if (response) {
        setdata(response.data);
      }
    } catch {
      // The page stays on its loading fallback when the blog cannot be loaded.
    } finally {
      setloading(false);
    }
  }

  useEffect(() => {
    getBlogsById();
    getBlogComment();
  }, [id]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-10 w-10 border-4 border-gray-200 border-t-black rounded-full animate-spin"></div>
      </div>
    );
  }

  if (!data) return null;

  function handleComments() {
    setshowcomments(true);
  }

  function handleCommentChange(e){
    setcomment(e.target.value)
  }
  
  async function handleCommentSubmit(e){
    e.preventDefault();
    const commentBlog=await commentBlogService(id,comment);
    toast.success(commentBlog.message);
    setcomment("")
    getBlogComment(); 
  }

async function getBlogComment(){
   const getBlogComment=await getBlogCommentService(id);
   setblogComments(getBlogComment.data);
}

  return (
    <div className="min-h-screen bg-[#f7f7f5] px-4 py-6 sm:px-6 sm:py-10 lg:py-14">
      <main className="mx-auto max-w-6xl">
        <article className="overflow-hidden rounded-2xl border border-gray-200/80 bg-white shadow-[0_18px_55px_-38px_rgba(15,23,42,0.45)] sm:rounded-[1.75rem]">
          <div className="relative h-[220px] overflow-hidden bg-gray-200 sm:h-[360px] lg:h-[440px]">
            <img
              src={data.imageUrl}
              alt={data.title}
              className="h-full w-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-black/35 via-transparent to-transparent" />
          </div>

          <div className="px-5 py-7 sm:px-10 sm:py-10 lg:px-16 lg:py-14">
            <div className="mx-auto max-w-3xl">
              {data.category && (
                <p className="mb-4 text-xs font-bold uppercase tracking-[0.24em] text-indigo-600">
                  {data.category}
                </p>
              )}
              <h1 className="text-[2rem] font-bold leading-[1.12] tracking-[-0.035em] text-gray-950 sm:text-5xl">
                {data.title}
              </h1>
              <div className="my-7 h-px w-full bg-gray-100 sm:my-9" />
              <p className="whitespace-pre-wrap break-words text-base leading-8 text-gray-600 sm:text-lg sm:leading-9">
                {data.description}
              </p>
            </div>
          </div>
        </article>

        <section className="mx-auto mt-6 max-w-3xl rounded-2xl border border-gray-200/80 bg-white p-5 shadow-[0_16px_45px_-35px_rgba(15,23,42,0.4)] sm:mt-8 sm:p-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-bold uppercase tracking-[0.2em] text-gray-400">Discussion</p>
              <div className="mt-1 flex items-center gap-2.5">
                <h2 className="text-xl font-bold tracking-tight text-gray-900 sm:text-2xl">
                  Join the conversation
                </h2>
                <span className="inline-flex min-w-7 items-center justify-center rounded-full bg-gray-100 px-2 py-1 text-xs font-semibold text-gray-600">
                  {blogComments.length}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleComments}
              className="w-full shrink-0 rounded-xl bg-gray-950 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-100 sm:w-auto"
            >
              Add a comment
            </button>
          </div>
          

          {showcomments && (
            <form onSubmit={handleCommentSubmit} className="mt-6 flex flex-col gap-3 border-t border-gray-100 pt-6 sm:flex-row">
              <input
                value={comment}
                name="comment"
                onChange={handleCommentChange}
                type="text"
                placeholder="Share your thoughts..."
                className="min-w-0 flex-1 rounded-xl border border-gray-200 bg-gray-50 px-4 py-3 text-sm text-gray-900 outline-none transition placeholder:text-gray-400 focus:border-indigo-500 focus:bg-white focus:ring-4 focus:ring-indigo-50"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white transition hover:bg-indigo-700 focus:outline-none focus:ring-4 focus:ring-indigo-100"
              >
                Post comment
              </button>
            </form>
          )}

          {blogComments.length > 0 ? (
            <div className="mt-7 space-y-3">
              {blogComments.map((a, index) => {
                const userName = a.userId?.userName || "Anonymous";
                const initial = userName.charAt(0).toUpperCase();

                return (
                  <div key={index} className="flex gap-3 rounded-xl border border-gray-100 bg-gray-50/70 px-4 py-4">
                    <div className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-gray-900 text-xs font-bold text-white">
                      {initial}
                    </div>
                    <div className="min-w-0">
                      <p className="text-sm font-semibold text-gray-900">{userName}</p>
                      <p className="mt-1 break-words text-sm leading-6 text-gray-600">{a.text}</p>
                    </div>
                  </div>
                );
              })}
            </div>
          ) : (
            <div className="mt-7 rounded-xl border border-dashed border-gray-200 px-5 py-8 text-center">
              <p className="text-sm text-gray-500">No comments yet. Start the conversation.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default BlogByID;
