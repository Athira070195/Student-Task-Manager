import React, { useId, useState } from 'react';
import {
  CheckCircleIcon,
  CheckIcon,
  ClipboardListIcon,
  ClockIcon,
  PencilIcon,
  Trash2Icon,
  UploadCloudIcon,
  XIcon,
} from './Icons';
import { readFileAsDataUrl } from '../utils/storage';

/**
 * Renders a single student task card with media preview, status badge, inline editing, and actions.
 */
function TaskCard({ task, onComplete, onEdit, onDelete }) {
  const [isEditing, setIsEditing] = useState(false);
  const [editName, setEditName] = useState(task.taskname || '');
  const [editDescription, setEditDescription] = useState(task.taskdescribe || '');
  const [editImage, setEditImage] = useState(task.image || '');
  const [editImageName, setEditImageName] = useState('');

  const uid = useId();
  const nameInputId = `${uid}-name`;
  const descInputId = `${uid}-desc`;
  const imageInputId = `${uid}-image`;

  const isCompleted = String(task.status).toLowerCase() === 'completed';

  const startEditing = () => {
    setEditName(task.taskname || '');
    setEditDescription(task.taskdescribe || '');
    setEditImage(task.image || '');
    setEditImageName('');
    setIsEditing(true);
  };

  const cancelEditing = () => {
    setIsEditing(false);
    setEditImageName('');
  };

  const handleEditImageChange = async (e) => {
    const file = e.target.files?.[0];
    if (file) {
      setEditImageName(file.name);
      try {
        const dataUrl = await readFileAsDataUrl(file);
        setEditImage(dataUrl);
      } catch {
        // Keep existing editImage if reading fails.
      }
    }
  };

  const handleSave = (e) => {
    e.preventDefault();
    if (editName.trim() === '' && editDescription.trim() === '' && editImage === '') {
      alert('enter details');
      return;
    }

    onEdit({
      taskname: editName.trim(),
      taskdescribe: editDescription.trim(),
      image: editImage,
    });
    setIsEditing(false);
  };

  const activeImage = isEditing ? editImage : task.image;

  return (
    <article className="task-card">
      {activeImage ? (
        <div className="task-card-media">
          <img
            src={activeImage}
            alt={(isEditing ? editName : task.taskname) || 'Task attachment'}
            className="task-card-image"
          />
        </div>
      ) : (
        <div className="task-card-media task-card-media--empty">
          <div className="task-card-placeholder-icon">
            <ClipboardListIcon className="icon-xl" />
          </div>
        </div>
      )}

      {isEditing ? (
        <form onSubmit={handleSave} className="task-card-body task-edit-form">
          <div className="task-edit-fields">
            <label className="field-group" htmlFor={nameInputId}>
              <span className="field-label">Task Name</span>
              <input
                id={nameInputId}
                type="text"
                value={editName}
                onChange={(e) => setEditName(e.target.value)}
                placeholder="Enter task name"
                className="field-input"
              />
            </label>

            <label className="field-group" htmlFor={descInputId}>
              <span className="field-label">Task Description</span>
              <textarea
                id={descInputId}
                rows={3}
                value={editDescription}
                onChange={(e) => setEditDescription(e.target.value)}
                placeholder="Enter task description"
                className="field-textarea"
              />
            </label>

            <div className="field-group">
              <span className="field-label">Task Image</span>
              <div className="task-edit-media-actions">
                <label htmlFor={imageInputId} className="btn-edit-image">
                  <UploadCloudIcon className="icon-sm" />
                  <span>{editImageName || (editImage ? 'Change Image' : 'Upload Image')}</span>
                  <input
                    id={imageInputId}
                    type="file"
                    accept="image/*"
                    onChange={handleEditImageChange}
                    className="sr-only"
                  />
                </label>

                {editImage && (
                  <button
                    type="button"
                    onClick={() => {
                      setEditImage('');
                      setEditImageName('');
                    }}
                    className="btn-remove-image"
                  >
                    <XIcon className="icon-xs" />
                    <span>Remove</span>
                  </button>
                )}
              </div>
            </div>
          </div>

          <footer className="task-card-footer">
            <button type="submit" className="btn-task-complete">
              <CheckIcon className="icon-sm" />
              <span>Save Changes</span>
            </button>
            <button
              type="button"
              onClick={cancelEditing}
              className="btn-task-cancel"
            >
              <XIcon className="icon-sm" />
              <span>Cancel</span>
            </button>
          </footer>
        </form>
      ) : (
        <div className="task-card-body">
          <header className="task-card-header">
            {isCompleted ? (
              <span role="status" className="status-badge status-badge--completed">
                <CheckCircleIcon className="icon-xs" />
                <span>Completed</span>
              </span>
            ) : (
              <span role="status" className="status-badge status-badge--pending">
                <ClockIcon className="icon-xs" />
                <span>Pending</span>
              </span>
            )}

            <h3 className="task-card-title">
              {task.taskname || 'Untitled Task'}
            </h3>
          </header>

          <div className="task-card-desc-wrap">
            <p className="task-card-description">{task.taskdescribe}</p>
          </div>

          <footer className="task-card-footer">
            {isCompleted ? (
              <button
                type="button"
                disabled
                className="btn-task-completed"
              >
                <CheckIcon className="icon-sm" />
                <span>Completed</span>
              </button>
            ) : (
              <button
                type="button"
                onClick={onComplete}
                className="btn-task-complete"
              >
                <CheckCircleIcon className="icon-sm" />
                <span>Complete Task</span>
              </button>
            )}

            <button
              type="button"
              onClick={startEditing}
              className="btn-task-edit"
              aria-label={`Edit ${task.taskname || 'task'}`}
            >
              <PencilIcon className="icon-sm" />
              <span>Edit</span>
            </button>

            <button
              type="button"
              onClick={onDelete}
              className="btn-task-delete"
              aria-label={`Delete ${task.taskname || 'task'}`}
            >
              <Trash2Icon className="icon-sm" />
              <span>Delete</span>
            </button>
          </footer>
        </div>
      )}
    </article>
  );
}

export default TaskCard;
