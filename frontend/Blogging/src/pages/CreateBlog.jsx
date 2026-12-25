import React, { useState } from "react";
import { createBlogService } from "../services/blogService.js";
import toast, { Toaster } from "react-hot-toast";

const styles = {
  page: {
    minHeight: "100vh",
    padding: "48px 20px",
    background: "#f7f5f0",
    fontFamily: "Inter, ui-sans-serif, system-ui, -apple-system, sans-serif",
  },
  card: {
    width: "100%",
    maxWidth: "640px",
    margin: "0 auto",
    padding: "32px",
    boxSizing: "border-box",
    backgroundColor: "#ffffff",
    border: "1px solid #e9e5dc",
    borderRadius: "24px",
    boxShadow: "0 20px 50px rgba(54, 48, 37, 0.08)",
  },
  eyebrow: {
    margin: "0 0 10px",
    color: "#746b5c",
    fontSize: "13px",
    fontWeight: 700,
    letterSpacing: "0.12em",
    textTransform: "uppercase",
  },
  title: {
    margin: "0",
    color: "#24231f",
    fontSize: "clamp(28px, 5vw, 40px)",
    lineHeight: 1.15,
  },
  intro: {
    margin: "12px 0 32px",
    color: "#77746d",
    fontSize: "16px",
    lineHeight: 1.6,
  },
  field: {
    display: "flex",
    flexDirection: "column",
    gap: "8px",
    marginBottom: "22px",
  },
  label: {
    color: "#45433c",
    fontSize: "14px",
    fontWeight: 700,
  },
  input: {
    width: "100%",
    boxSizing: "border-box",
    padding: "14px 16px",
    color: "#24231f",
    backgroundColor: "#faf9f6",
    border: "1px solid #e3ded4",
    borderRadius: "12px",
    outline: "none",
    fontSize: "15px",
    fontFamily: "inherit",
  },
  upload: {
    display: "flex",
    alignItems: "center",
    gap: "14px",
    padding: "16px",
    backgroundColor: "#faf9f6",
    border: "1px dashed #cfc8ba",
    borderRadius: "12px",
  },
  fileButton: {
    flexShrink: 0,
    padding: "10px 14px",
    color: "#45433c",
    backgroundColor: "#eeeae2",
    borderRadius: "9px",
    fontSize: "14px",
    fontWeight: 700,
    cursor: "pointer",
  },
  fileName: {
    overflow: "hidden",
    color: "#77746d",
    fontSize: "14px",
    textOverflow: "ellipsis",
    whiteSpace: "nowrap",
  },
  button: {
    width: "100%",
    marginTop: "8px",
    padding: "15px 20px",
    color: "#ffffff",
    background: "#292823",
    border: 0,
    borderRadius: "12px",
    boxShadow: "0 8px 18px rgba(54, 48, 37, 0.16)",
    fontSize: "15px",
    fontWeight: 700,
    cursor: "pointer",
  },
};

const CreateBlog = () => {
  const [data, setdata] = useState({
    title: "",
    description: "",
    category: "",
  });

  const [image, setimage] = useState(null);

  function handleDataChange(e) {
    const { value, name } = e.target;
    setdata((prev) => ({
      ...prev,
      [name]: value,
    }));
  }

  function handleImageChange(e) {
    const files = e.target.files[0];
    setimage(files);
  }

  function Modifieddata() {
    const formdata = new FormData();
    formdata.append("title", data.title);
    formdata.append("description", data.description);
    formdata.append("category", data.category);
    formdata.append("imageUrl", image);

    return formdata;
  }

  async function hanldeFormSubmit(e) {
    try {
      e.preventDefault();
      let data = Modifieddata();
      if (data) {
        const response = await createBlogService(data);
        toast.success(response.data.message);
      }
    } catch (error) {
      console.log("error is", error.response);
    }
  }

  return (
    <>
      <Toaster />
      <main style={styles.page}>
        <section style={styles.card}>
          <p style={styles.eyebrow}>Share your story</p>
          <h1 style={styles.title}>Create a new blog</h1>
          <p style={styles.intro}>
            Turn your ideas into something worth reading. Add a title, tell your story, and choose a cover image.
          </p>

          <form action="" onSubmit={hanldeFormSubmit}>
            <div style={styles.field}>
              <label style={styles.label} htmlFor="blog-title">
                Blog title
              </label>
              <input
                id="blog-title"
                name="title"
                onChange={handleDataChange}
                value={data.title}
                type="text"
                placeholder="Give your blog a memorable title"
                style={styles.input}
              />
            </div>

            <div style={styles.field}>
              <label style={styles.label} htmlFor="blog-description">
                Your story
              </label>
              <textarea
                id="blog-description"
                name="description"
                onChange={handleDataChange}
                value={data.description}
                placeholder="What would you like to share?"
                rows="7"
                style={{ ...styles.input, resize: "vertical", lineHeight: 1.6 }}
              />
            </div>

            <div>
              <select onChange={handleDataChange} value={data.category} name="category" id="" style={styles.input}>
                <option value="option">Select Option</option>
                <option value="Technology">Technology</option>
                <option value="Fashion">Fashion</option>
                <option value="Fitness">Fitness</option>
              </select>
            </div>

            <div style={styles.field}>
              <span style={styles.label}>Cover image</span>
              <div style={styles.upload}>
                <label style={styles.fileButton} htmlFor="blog-image">
                  Choose image
                </label>
                <span style={styles.fileName}>{image ? image.name : "JPG, PNG or WEBP"}</span>
                <input
                  onChange={handleImageChange}
                  type="file"
                  name="imageUrl"
                  id="blog-image"
                  accept="image/*"
                  hidden
                />
              </div>
            </div>

            <button type="submit" style={styles.button}>
              Publish blog
            </button>
          </form>
        </section>
      </main>
    </>
  );
};

export default CreateBlog;
