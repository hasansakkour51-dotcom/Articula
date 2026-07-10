// EditForm
import React from "react";

function EditForm({ editForm, setEditForm, onSave, onCancel }) {
  return (
    <form onSubmit={onSave} className="d-flex flex-column gap-2">
      <input
        type="text"
        value={editForm.field_name}
        onChange={(e) =>
          setEditForm({ ...editForm, field_name: e.target.value })
        }
        placeholder="First Name"
        className="form-control"
      />
      <input
        type="text"
        value={editForm.field_surname}
        onChange={(e) =>
          setEditForm({ ...editForm, field_surname: e.target.value })
        }
        placeholder="Surname"
        className="form-control"
      />
      <input
        type="email"
        value={editForm.mail}
        onChange={(e) => setEditForm({ ...editForm, mail: e.target.value })}
        placeholder="Email"
        className="form-control"
      />
      <input
        type="text"
        value={editForm.field_mobile}
        onChange={(e) =>
          setEditForm({ ...editForm, field_mobile: e.target.value })
        }
        placeholder="Mobile"
        className="form-control"
      />
      <div className="mt-2 d-flex gap-2">
        <button type="submit" className="btn btn-success">
          Save
        </button>
        <button type="button" className="btn btn-secondary" onClick={onCancel}>
          Cancel
        </button>
      </div>
    </form>
  );
}

export default EditForm;
