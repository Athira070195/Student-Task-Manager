import React, { useEffect, useRef, useState } from 'react';
import StatsSection from './components/StatsSection';
import TaskCard from './components/TaskCard';
import {
  BookOpenCheckIcon,
  PlusCircleIcon,
  PlusIcon,
  UploadCloudIcon,
} from './components/Icons';
import {
  loadTasksFromStorage,
  readFileAsDataUrl,
  saveTasksToStorage,
} from './utils/storage';

function Adddetails() {
  const [taskname, settask] = useState('');
  const [taskdescribe, settaskdescribe] = useState('');
  const [status] = useState('Pending');
  const [image, setImage] = useState('');
  const [imageName, setImageName] = useState('');
  const [arr, setarr] = useState(() => loadTasksFromStorage());
  const taskref = useRef(null);
  const fileInputRef = useRef(null);

  useEffect(() => {
    saveTasksToStorage(arr);
  }, [arr]);

  const taskcount = arr.length;
  const completedtask = arr.filter((entertasks) => entertasks.status === 'completed').length;
  const pendingtask = arr.filter((entertasks) => entertasks.status !== 'completed').length;

  // Add task details
  const addstudent = () => {
    if (taskname.trim() === '' && taskdescribe.trim() === '' && image === '') {
      alert('enter details');
      taskref.current?.focus();
      return;
    }

    const addtasks = {
      id: `${Date.now()}-${Math.random ().toString(36).slice(2, 8)}`,
      taskname: taskname.trim(),
      taskdescribe: taskdescribe.trim(),
      status: status,
      image: image,
    };

    setarr((prev) => [...prev, addtasks]);
    settask('');
    settaskdescribe('');
    setImage('');
    setImageName('');
    if (fileInputRef.current) {
      fileInputRef.current.value = '';
    }

    taskref.current?.focus();
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    addstudent();
  };

  // Delete tasks
  const deltask = (gn) => {
    const del = arr.filter((_, index) => index !== gn);
    setarr(del);
  };

  // Button changing from pending to completed
  const completedTaskbtn = (index) => {
    const taskcomplete = arr.map((entertasks, i) => {
      if (i === index) {
        return { ...entertasks, status: 'completed' };
      }
      return entertasks;
    });
    setarr(taskcomplete);
  };

  // Edit task details (task name, description, image)
  const edittask = (index, updatedTask) => {
    const updated = arr.map((entertasks, i) => {
      if (i === index) {
        return {
          ...entertasks,
          taskname: updatedTask.taskname,
          taskdescribe: updatedTask.taskdescribe,
          image: updatedTask.image,
        };
      }
      return entertasks;
    });
    setarr(updated);
  };

  // Adding images (converted to Data URL so images persist in localStorage)
  const imagehandle = async (e) => {
    const imageselect = e.target.files?.[0];

    if (imageselect) {
      setImageName(imageselect.name);
      try {
        const dataUrl = await readFileAsDataUrl(imageselect);
        setImage(dataUrl);
      } catch {
        setImage('');
        setImageName('');
      }
    } else {
      setImage('');
      setImageName('');
    }
  };

  return (
    <main className="dashboard-main">
      {/* Dashboard Statistics Section */}
      <StatsSection
        totalCount={taskcount}
        completedCount={completedtask}
        pendingCount={pendingtask}
      />

      {/* Add Task Form Section */}
      <section aria-labelledby="add-task-heading">
        <div className="form-card">
          <div className="form-card-header">
            <div className="form-header-icon">
              <PlusCircleIcon className="icon-md" />
            </div>
            <div>
              <h2 id="add-task-heading" className="section-heading">
                Add New Task
              </h2>
              <p className="section-subtitle">
                Create a coursework task, study reminder, or lab assignment.
              </p>
            </div>
          </div>

          <form id="add-task-form" onSubmit={handleSubmit} className="add-task-form">
            <div className="form-col-inputs">
              <label className="field-group" htmlFor="task-name-input">
                <span className="field-label">Task Name</span>
                <input
                  id="task-name-input"
                  type="text"
                  name="text"
                  value={taskname}
                  ref={taskref}
                  onChange={(e) => settask(e.target.value)}
                  placeholder="e.g., Organic Chemistry Lab Report"
                  className="field-input"
                />
              </label>

              <label className="field-group" htmlFor="task-desc-input">
                <span className="field-label">Task Description</span>
                <textarea
                  id="task-desc-input"
                  rows={3}
                  value={taskdescribe}
                  onChange={(e) => settaskdescribe(e.target.value)}
                  placeholder="Summarize key requirements, chapters to review, or submission notes..."
                  className="field-textarea"
                />
              </label>
            </div>

            <div className="form-col-upload">
              <div className="field-group">
                <span className="field-label">Upload Image</span>
                <label htmlFor="task-image-input" className="upload-dropzone">
                  <div className="upload-icon-wrap">
                    <UploadCloudIcon className="icon-md" />
                  </div>
                  <div className="upload-text-wrap">
                    <span className="upload-filename">
                      {imageName || 'Choose a task image'}
                    </span>
                    <span className="upload-hint">
                      Optional cover photo (PNG, JPG)
                    </span>
                  </div>
                  <input
                    id="task-image-input"
                    ref={fileInputRef}
                    type="file"
                    accept="image/*"
                    onChange={imagehandle}
                    className="sr-only"
                  />
                </label>
              </div>

              <div className="form-actions">
                <button type="submit" className="btn-add-task">
                  <PlusIcon className="icon-sm" />
                  <span>Add Task</span>
                </button>
              </div>
            </div>
          </form>
        </div>
      </section>

      {/* Task Cards Section */}
      <section aria-labelledby="tasks-heading" className="tasks-section">
        <div className="tasks-section-header">
          <div className="tasks-title-group">
            <h2 id="tasks-heading" className="section-heading">
              Your Tasks
            </h2>
            <span role="status" className="tasks-count-pill">
              {taskcount}
            </span>
          </div>
        </div>

        {arr.length > 0 ? (
          <div className="task-grid">
            {arr.map((entertasks, index) => (
              <TaskCard
                key={entertasks.id ?? index}
                task={entertasks}
                onComplete={() => completedTaskbtn(index)}
                onEdit={(updatedTask) => edittask(index, updatedTask)}
                onDelete={() => deltask(index)}
              />
            ))}
          </div>
        ) : (
          <div className="empty-state">
            <div className="empty-state-icon">
              <BookOpenCheckIcon className="icon-xl" />
            </div>
            <div className="empty-state-copy">
              <h3 className="empty-state-title">No tasks available</h3>
              <p className="empty-state-description">
                Your study list is clear. Use the Add New Task form above to create an assignment or study goal.
              </p>
            </div>
          </div>
        )}
      </section>
    </main>
  );
}

export default Adddetails;
