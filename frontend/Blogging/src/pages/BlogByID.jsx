import { useEffect, useState } from "react";
import {
  commentBlogService,
  commentDeleteService,
  editBlogCommentService,
  getBlogById,
  getBlogCommentService,
} from "../services/blogService.js";
import { useParams } from "react-router-dom";
import toast from "react-hot-toast";
import { useAuth } from "../context/AuthContext.jsx";

const BlogByID = () => {
  const [data, setdata] = useState(null);
  const [loading, setloading] = useState(true);
  const [showcomments, setshowcomments] = useState(false);
  const [comment, setcomment] = useState("");
  const [blogComments, setblogComments] = useState({
    comments: [],
    totalPages: 0,
    hasNextPage: false,
    totalDocuments: 0,
    currentPage: 1,
  });
  const [page, setpage] = useState(1);
  const [commentLoading, setcommentLoading] = useState(false);
  const [deletepopup, setdeletepopup] = useState(false);
  const [blogId, setblogId] = useState("");
  const [isDeleted, setisDeleted] = useState(false);
  const [editComment, seteditComment] = useState("");
  const [editInput, seteditInput] = useState("");
  const [isEdited, setisEdited] = useState(false);

  const { id } = useParams();
  const user = useAuth();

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
  }, [id]);

  useEffect(() => {
    getBlogComment();
  }, [page]);

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        <div className="h-10 w-10 animate-spin rounded-full border-4 border-[#e5e0d6] border-t-[#292823]"></div>
      </div>
    );
  }

  if (!data) return null;

  function handleComments() {
    setshowcomments(true);
  }

  function handleCommentChange(e) {
    setcomment(e.target.value);
  }

  async function handleCommentSubmit(e) {
    e.preventDefault();
    const commentBlog = await commentBlogService(id, comment);
    toast.success(commentBlog.message);
    setcomment("");
    getBlogComment();
  }

  async function getBlogComment() {
    setcommentLoading(true);
    try {
      const getBlogComment = await getBlogCommentService(id, page, 1);
      setblogComments(getBlogComment.data);
    } catch (error) {
    } finally {
      setcommentLoading(false);
    }
  }

  function handleCommentDelete(blog) {
    setdeletepopup(true);
    setblogId(blog._id);
  }

  function handleEditComment(blog) {
    seteditComment(true);
    setblogId(blog._id);
  }

  async function handleDeleteYes() {
    try {
      setisDeleted(true);
      const commentDelete = await commentDeleteService(blogId);
      console.log("commentdelete", commentDelete);
      if (commentDelete.success) {
        toast.success(commentDelete.message);
        setdeletepopup(false);
      }
      console.log("blogcomments are", blogComments);
      if (blogComments.currentPage > 1 && blogComments.comments.length == 1) {
        setpage((prev) => prev - 1);
      }
      getBlogComment();
    } catch (error) {
      toast.error(error.response.data.message || "Something went Wrong");
    } finally {
      setisDeleted(false);
    }
  }

  async function handleBlogEdit() {
    try {
      setisEdited(true);
      const editBlogComment = await editBlogCommentService(blogId, editInput);
      if (editBlogComment.success) {
        toast.success(editBlogComment.message);
        seteditComment(false);
      }
    } catch (error) {
      toast.error(error.response.data);
    } finally {
      setisEdited(false);
    }
  }

  return (
    <div className="min-h-screen bg-[#f7f5f0] px-4 py-8 sm:px-6 sm:py-12 lg:py-16">
      <main className="mx-auto max-w-6xl">
        <article>
          <div className="relative aspect-[16/10] max-h-[520px] overflow-hidden rounded-[1.25rem] border border-[#e9e5dc] bg-[#eeeae2] shadow-[0_24px_70px_-45px_rgba(54,48,37,0.35)] sm:rounded-[1.75rem] lg:aspect-[16/7]">
            {data.imageUrl ? (
              <img src={data.imageUrl} alt={data.title} className="h-full w-full object-cover" />
            ) : (
              <div className="flex h-full items-center justify-center text-sm text-[#8c8375]">No image available</div>
            )}
            <div className="pointer-events-none absolute inset-x-0 bottom-0 h-24 bg-gradient-to-t from-[#292823]/10 to-transparent" />
          </div>

          <div className="mx-auto max-w-3xl px-1 pt-8 sm:pt-12">
            <p className="mb-4 text-xs font-semibold uppercase tracking-[0.22em] text-[#8c8375]">The Journal</p>
            {data.category && (
              <span className="mb-5 inline-flex items-center gap-2 rounded-full border border-[#e5e0d6] bg-white/80 px-3.5 py-1.5 text-xs font-semibold text-[#746b5c]">
                <span className="h-1.5 w-1.5 rounded-full bg-[#9b8d76]" />
                {data.category}
              </span>
            )}
            <h1 className="text-[2.5rem] font-semibold leading-[1.05] tracking-[-0.05em] text-[#24231f] sm:text-5xl lg:text-6xl">
              {data.title}
            </h1>
            <div className="my-7 h-px w-14 bg-[#b8ad9a] sm:my-9" />
            <p className="whitespace-pre-wrap break-words text-[17px] leading-[1.85] text-[#5f5b54] sm:text-lg sm:leading-[1.95]">
              {data.description}
            </p>
          </div>
        </article>

        <section className="mx-auto mt-14 max-w-3xl rounded-[1.25rem] border border-[#e9e5dc] bg-white/55 px-5 py-6 sm:mt-20 sm:px-8 sm:py-8">
          <div className="flex flex-col gap-5 sm:flex-row sm:items-center sm:justify-between">
            <div>
              <p className="text-xs font-semibold uppercase tracking-[0.2em] text-[#8c8375]">Reader notes</p>
              <div className="mt-2 flex items-center gap-2.5">
                <h2 className="text-xl font-semibold tracking-tight text-[#292823] sm:text-2xl">
                  Join the conversation
                </h2>
                <span className="inline-flex min-w-7 items-center justify-center rounded-full bg-[#eeeae2] px-2 py-1 text-xs font-semibold text-[#746b5c]">
                  {blogComments.totalDocuments}
                </span>
              </div>
            </div>
            <button
              type="button"
              onClick={handleComments}
              className="w-full shrink-0 rounded-full bg-[#292823] px-5 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-[#45433c] focus:outline-none focus:ring-4 focus:ring-[#e7e1d5] sm:w-auto"
            >
              Share a thought
            </button>
          </div>

          {showcomments && (
            <form
              onSubmit={handleCommentSubmit}
              className="mt-6 flex flex-col gap-3 rounded-2xl border border-[#e9e5dc] bg-[#fffefa] p-3 sm:flex-row"
            >
              <input
                value={comment}
                name="comment"
                onChange={handleCommentChange}
                type="text"
                placeholder="Share your thoughts..."
                className="min-w-0 flex-1 rounded-xl border border-transparent bg-transparent px-3 py-2.5 text-sm text-gray-900 outline-none transition placeholder:text-[#aaa49a] focus:border-[#ded7ca] focus:bg-white"
              />
              <button
                type="submit"
                className="shrink-0 rounded-xl bg-[#292823] px-5 py-3 text-sm font-semibold text-white transition hover:bg-[#45433c] focus:outline-none focus:ring-4 focus:ring-[#e7e1d5]"
              >
                Post comment
              </button>
            </form>
          )}

          {blogComments.comments && blogComments.comments.length > 0 ? (
            <div className="mt-6">
              {blogComments.comments.map((a) => {
                const userName = a.userId?.userName || "Anonymous";
                const initial = userName.charAt(0).toUpperCase();

                return (
                  <div key={a._id} className="flex gap-3 border-t border-[#ebe7de] py-5 first:border-t-0 sm:gap-4">
                    <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full border border-[#ddd5c7] bg-[#eeeae2] text-xs font-bold text-[#45433c]">
                      {initial}
                    </div>

                    <div className="min-w-0 flex-1">
                      <div className="flex items-start justify-between gap-3">
                        <p className="text-sm font-semibold text-[#292823]">{userName}</p>
                        {user.user && user.user.userId == a.userId._id ? (
                          <button
                            type="button"
                            onClick={() => {
                              handleCommentDelete(a);
                            }}
                            className="rounded-full px-2 py-1 text-xs font-semibold text-[#9b6257] transition hover:bg-[#f4ece8] hover:text-[#7c463b]"
                          >
                            Delete
                          </button>
                        ) : null}
                      </div>
                      {user.user && user.user.userId == a.userId._id ? (
                        <button
                          type="button"
                          onClick={() => {
                            handleEditComment(a);
                          }}
                          className="rounded-full px-2 py-1 text-xs font-semibold text-[#9b6257] transition hover:bg-[#f4ece8] hover:text-[#7c463b]"
                        >
                          Edit
                        </button>
                      ) : null}
                      <p className="mt-1 break-words text-sm leading-6 text-[#5f5b54]">{a.text}</p>
                    </div>
                  </div>
                );
              })}

              {deletepopup && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#292823]/35 px-4 backdrop-blur-sm">
                  <div className="w-full max-w-sm rounded-2xl border border-[#e9e5dc] bg-[#fffefa] p-6 shadow-2xl">
                    <h3 className="text-lg font-semibold text-[#292823]">Delete this comment?</h3>
                    <p className="mt-2 text-sm leading-6 text-[#746b5c]">This action cannot be undone.</p>
                    <div className="mt-6 flex justify-end gap-2">
                      <button
                        type="button"
                        className="rounded-xl border border-[#e3ded4] px-4 py-2.5 text-sm font-semibold text-[#746b5c] transition hover:bg-[#f7f5f0]"
                        onClick={() => {
                          setdeletepopup(false);
                        }}
                      >
                        Cancel
                      </button>
                      <button
                        disabled={isDeleted}
                        type="button"
                        className="rounded-xl bg-[#292823] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#45433c]"
                        onClick={handleDeleteYes}
                      >
                        {isDeleted ? "Deleting" : "Deleted"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
              {editComment && (
                <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#292823]/35 px-4 backdrop-blur-sm">
                  <div className="w-full max-w-sm rounded-2xl border border-[#e9e5dc] bg-[#fffefa] p-6 shadow-2xl">
                    <h3 className="text-lg font-semibold text-[#292823]">Edit this comment?</h3>
                    <p className="mt-2 text-sm leading-6 text-[#746b5c]">This action cannot be undone.</p>
                    <div className="mt-6 flex justify-end gap-2">
                      <input
                        type="text"
                        value={editInput}
                        onChange={(e) => {
                          seteditInput(e.target.value);
                        }}
                        placeholder="Enter your new comment here"
                      />
                      <button
                        type="button"
                        className="rounded-xl border border-[#e3ded4] px-4 py-2.5 text-sm font-semibold text-[#746b5c] transition hover:bg-[#f7f5f0]"
                        onClick={() => {
                          seteditComment(false);
                        }}
                      >
                        Cancel
                      </button>
                      <button
                        disabled={isEdited}
                        type="button"
                        className="rounded-xl bg-[#292823] px-4 py-2.5 text-sm font-semibold text-white transition hover:bg-[#45433c]"
                        onClick={handleBlogEdit}
                      >
                        {isEdited ? "Editing" : "Edit"}
                      </button>
                    </div>
                  </div>
                </div>
              )}
              <nav
                aria-label="Comment pagination"
                className="mt-2 flex items-center justify-between border-t border-[#ebe7de] pt-5"
              >
                <button
                  type="button"
                  disabled={commentLoading || page === 1}
                  onClick={() => setpage((prev) => prev - 1)}
                  className="rounded-full border border-[#e3ded4] bg-white/70 px-4 py-2 text-sm font-semibold text-[#746b5c] transition hover:border-[#cfc8ba] hover:bg-white disabled:cursor-not-allowed disabled:opacity-40"
                >
                  ← Prev
                </button>
                <p className="text-xs font-medium text-[#9b9589]">
                  Page <span className="text-[#292823]">{page}</span> of{" "}
                  <span className="text-[#292823]">{blogComments.totalPages}</span>
                </p>
                {blogComments.hasNextPage ? (
                  <button
                    type="button"
                    disabled={commentLoading}
                    onClick={() => setpage((prev) => prev + 1)}
                    className="rounded-full bg-[#292823] px-4 py-2 text-sm font-semibold text-white transition hover:bg-[#45433c] disabled:cursor-not-allowed disabled:opacity-40"
                  >
                    Next →
                  </button>
                ) : (
                  <span className="w-[76px]" aria-hidden="true" />
                )}
              </nav>
            </div>
          ) : (
            <div className="mt-6 rounded-2xl border border-dashed border-[#dcd5c9] px-5 py-9 text-center">
              <p className="text-sm font-medium text-[#746b5c]">No comments yet.</p>
              <p className="mt-1 text-sm text-[#8c8375]">Be the first to share a thought.</p>
            </div>
          )}
        </section>
      </main>
    </div>
  );
};

export default BlogByID;
