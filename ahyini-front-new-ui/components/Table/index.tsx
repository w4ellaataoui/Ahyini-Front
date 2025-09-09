import { useTranslation } from "next-i18next";
import Image from "next/image";
import * as React from "react";
import ReactSelect from "react-select";
import { toast } from "react-toastify";
import { useLazyQuery, useMutation, useQuery } from "@apollo/client";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import {
  DELETE_STUDENTS,
  EXPORT_STUDENTS,
  PRINT_STUDENTS,
} from "../../graphql/mutations/dashboard";
import { GET_STUDENTS } from "../../graphql/queries/dashboard";
import { formatDuration } from "../../helpers";
import spinner from "../../public/img/spinner.gif";
import ConfirmActionModal from "../ConfirmActionModal";
import EditStudentModal from "../EditStudentModal";
import GamesTable from "../GamesTable";
import Modal from "../Modal";
import StudentDetailsModal from "../StudentDetailsModal";
import { EyeIcon, JoystickIcon, PenIcon, TrashIcon } from "../svg";
import { LoopIcon } from "../svg";
import RefreshICon from "../svg/RefreshIcon";
import styles from "./Table.module.scss";

type Student = {
  id: number;
  username: string;
  student: {
    fullName: string;
    username: string;
    birthdate: string;
    totalScores: string;
    totaldurations: number;
    gender: string;
  };
};

type TableType<T> = { select?: string; actions?: string } & T;

const columnHelper = createColumnHelper<TableType<Student>>();

const Table = React.forwardRef((_props, ref) => {
  const { t, i18n } = useTranslation("common");
  const { t: t2 } = useTranslation("parent");

  const [page, setPage] = React.useState(1);
  const [nameFilter, setNameFilter] = React.useState("");
  const [genderFilter, setGenderFilter] = React.useState({
    value: "",
    label: "",
  });
  const [term, setTerm] = React.useState("");
  const [gender, setGender] = React.useState("");

  const { loading, data, refetch } = useQuery(GET_STUDENTS, {
    variables: { first: 4, page, term, gender },
  });
  const [deleteStudents, { loading: deleteStudentsLoading }] =
    useMutation(DELETE_STUDENTS);

  const [exportStudents, { loading: exportStudentsLoading }] =
    useLazyQuery(EXPORT_STUDENTS);

  const [printStudents, { loading: printStudentsLoading }] =
    useLazyQuery(PRINT_STUDENTS);

  const [rowSelection, setRowSelection] = React.useState({});

  const [selectedIds, setSelectedIds] = React.useState<number[]>([]);

  const [isStudentDetailsModalOpen, setIsStudentDetailsModalOpen] =
    React.useState(false);
  const [isDeleteStudentModalOpen, setIsDeleteStudentModalOpen] =
    React.useState(false);
  const [isEditStudentModalOpen, setIsEditStudentModalOpen] =
    React.useState(false);

  const [selectedStudentId, setSelectedStudentId] = React.useState(0);
  const [selectedStudent, setSelectedStudent] = React.useState<any>(null);

  const genderOptions = [
    { value: "BOY", label: t2("addStudentForm.boy") },
    { value: "GIRL", label: t2("addStudentForm.girl") },
  ];
  const actionOptions = [
    { value: "DELETE", label: t2("delete") },
    { value: "PRINT", label: t2("print") },
    { value: "EXPORT", label: t2("export") },
  ];

  const customSelectStyles = {
    control: (provided: any) => ({
      ...provided,
      cursor: "pointer",
      width: "280px",
      height: "60px",
      borderRadius: "17px",
      borderColor: "#19B8E2",
      fontSize: "1.4rem",
      "&:hover": {
        borderColor: "#19B8E2",
        boxShadow: "none",
      },
      "@media (max-width: 768px)": {
        width: "100%",
      },
    }),
    option: (provided: any) => ({
      ...provided,
      cursor: "pointer",
      padding: "15px",
      fontSize: "1.4rem",
    }),
  };
  const [showGamesTable, setShowGamesTable] = React.useState(false);

  const columns = [
    columnHelper.accessor("select", {
      header: ({ table }) => (
        <IndeterminateCheckbox
          {...{
            checked: table.getIsAllRowsSelected(),
            indeterminate: table.getIsSomeRowsSelected(),
            onChange: table.getToggleAllRowsSelectedHandler(),
          }}
        />
      ),
      cell: ({ row }) => (
        <IndeterminateCheckbox
          {...{
            checked: row.getIsSelected(),
            indeterminate: row.getIsSomeSelected(),
            onChange: row.getToggleSelectedHandler(),
          }}
        />
      ),
    }),
    columnHelper.accessor((row) => row.student?.fullName, {
      id: "fullName",
      cell: (info) => <span>{info.getValue()}</span>,
      header: () => <span>{t2("studentDetailsModal.fullname")} </span>,
    }),
    columnHelper.accessor((row) => row.username, {
      id: "username",
      cell: (info) => <span>{info.getValue()}</span>,
      header: () => <span>{t2("studentDetailsModal.username")}</span>,
    }),
    columnHelper.accessor(
      (row) =>
        new Date(row.student?.birthdate.replace(/-/g, "/")).toLocaleDateString(
          "en-GB"
        ),
      {
        id: "birthdate",
        cell: (info) => <span>{info.getValue()}</span>,
        header: () => <span>{t2("studentDetailsModal.birthdate")}</span>,
      }
    ),
    columnHelper.accessor((row) => row.student?.gender, {
      id: "gender",
      cell: (info) => <span>{info.getValue()}</span>,
      header: () => <span>{t2("studentDetailsModal.gender")}</span>,
    }),
    columnHelper.accessor((row) => `${Number(row.student?.totalScores)}`, {
      id: "scoreAverage",
      cell: (info) => <span>{info.getValue()}</span>,
      header: () => <span>{t2("studentDetailsModal.score")}</span>,
    }),
    columnHelper.accessor(
      (row) => formatDuration(row.student?.totaldurations, i18n.language),
      {
        id: "playTime",
        cell: (info) => <span>{info.getValue()}</span>,
        header: () => <span>{t2("studentDetailsModal.playTime")}</span>,
      }
    ),
    columnHelper.accessor("actions", {
      header: () => <span>{t2("actions")}</span>,
      cell: ({ cell }) => (
        <ActionCell
          onJoystickClick={() => {
            setSelectedStudentId(Number(cell.row.id));
            setShowGamesTable(true);
          }}
          onEyeClick={() => {
            setSelectedStudentId(Number(cell.row.id));
            setIsStudentDetailsModalOpen(true);
          }}
          onPenClick={() => {
            setSelectedStudent(cell.row.original);
            setIsEditStudentModalOpen(true);
          }}
          onTrashClick={() => {
            setSelectedStudent(cell.row.original);
            setSelectedStudentId(Number(cell.row.id));
            setIsDeleteStudentModalOpen(true);
          }}
        />
      ),
    }),
  ];
  const getRowId = (a: TableType<Student>) => {
    return a.id.toString();
  };
  const table = useReactTable({
    state: {
      rowSelection,
    },
    getRowId: getRowId,
    data: data?.students?.data || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection,
  });
  const handlePageInputChange = (e: any) => {
    const value = Number(e.target.value);
    if (
      !e.target.value ||
      value > data?.students.paginatorInfo.lastPage ||
      value < 1
    )
      return;
    setPage(Number(e.target.value));
  };
  const handeDeleteStudent = () => {
    deleteStudents({
      variables: {
        students_ids: [selectedStudent.id],
      },
      onCompleted: (data) => {
        toast.success(data.deleteStudent);
        refetch();
        setIsDeleteStudentModalOpen(false);
      },
    });
  };
  const handleFilterData = (e: React.SyntheticEvent) => {
    e.preventDefault();
    setPage(1);
    setGender(genderFilter.value);
    setTerm(nameFilter);
  };
  const resetFilters = () => {
    setTerm("");
    setNameFilter("");
    setGenderFilter({ value: "", label: "" });
    setGender("");
  };

  const handleBulkAction = (e: any) => {
    switch (e.value) {
      case "EXPORT":
        if (data?.students?.data.length == 0) return;
        exportStudents({
          variables: {
            ids: selectedIds,
          },
          onCompleted: (data) => {
            const link = document.createElement("a");
            link.href = data.exportStudents;
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            toast.success(t2("exportedSuccessfully"));
          },
        });
        break;
      case "PRINT":
        if (data?.students?.data.length == 0) return;
        printStudents({
          variables: {
            ids: selectedIds,
          },
          onCompleted: (data) => {
            const link = document.createElement("a");
            link.href = data.printStudents;
            link.target = "_blank";
            document.body.appendChild(link);
            link.click();
            document.body.removeChild(link);
            toast.success(t2("printedSuccessfully"));
          },
        });
        break;
      case "DELETE":
        if (selectedIds.length == 0) return;
        deleteStudents({
          variables: {
            students_ids: selectedIds,
          },
          onCompleted: (_data) => {
            toast.success(t2("deletedSuccessfully"));
            refetch();
          },
        });
        break;
      default:
        break;
    }
  };
  React.useImperativeHandle(ref, () => ({
    refetchData() {
      refetch();
    },
  }));

  React.useEffect(() => {
    const _selectedIds: number[] = [];
    Object.keys(rowSelection).forEach(function (key: string, index) {
      _selectedIds.push(parseInt(key));
    });
    setSelectedIds(_selectedIds);
  }, [JSON.stringify(rowSelection)]);

  return (
    <>
      <div
        className={`${styles.actionBar} ${showGamesTable ? styles.hidden : ""}`}
      >
        <form className={styles.filters} onSubmit={handleFilterData}>
          <div className={styles.input}>
            <label htmlFor="fullName">
              {t2("studentDetailsModal.fullname")}
            </label>
            <input
              value={nameFilter}
              onChange={(e) => setNameFilter(e.target.value)}
              type="text"
            />
          </div>
          <div className={styles.input}>
            <label htmlFor="fullName">{t2("studentDetailsModal.gender")}</label>
            <ReactSelect
              value={genderFilter}
              onChange={(newValue: any) => setGenderFilter(newValue)}
              options={genderOptions}
              isSearchable={false}
              styles={customSelectStyles}
              placeholder={""}
            ></ReactSelect>
          </div>
          <button className={styles.iconBtn}>
            <LoopIcon></LoopIcon>
          </button>
          <button
            onClick={resetFilters}
            className={`${styles.iconBtn} ${styles.refresh}`}
          >
            <RefreshICon></RefreshICon>
          </button>
        </form>

        <ReactSelect
          id={styles.bulkActionsSelect}
          //to prevent highlight after choosing an option
          value={{ value: "" }}
          isSearchable={false}
          controlShouldRenderValue={false}
          onChange={handleBulkAction}
          options={actionOptions}
          styles={customSelectStyles}
          placeholder={t2("groupedActions")}
        ></ReactSelect>
      </div>

      <div
        style={{
          overflowX: "auto",
        }}
      >
        {loading ? (
          <div className="spinner">
            <Image src={spinner} alt="spinner"></Image>
          </div>
        ) : (
          <table
            className={`${styles.table} ${
              showGamesTable ? styles.hidden : ""
            } `}
            cellSpacing="0"
            cellPadding="0"
          >
            <thead className={styles.thead}>
              {table.getHeaderGroups().map((headerGroup) => (
                <tr key={headerGroup.id}>
                  {headerGroup.headers.map((header) => (
                    <th className={styles.th} key={header.id}>
                      {header.isPlaceholder
                        ? null
                        : flexRender(
                            header.column.columnDef.header,
                            header.getContext()
                          )}
                    </th>
                  ))}
                </tr>
              ))}
            </thead>
            <tbody>
              {table.getRowModel()?.rows?.map((row) => (
                <tr key={row.id} className={styles.tr}>
                  {row.getVisibleCells().map((cell) => (
                    <td key={cell.id} className={styles.td}>
                      {flexRender(
                        cell.column.columnDef.cell,
                        cell.getContext()
                      )}
                    </td>
                  ))}
                </tr>
              ))}
            </tbody>
          </table>
        )}

        {/* student details modal */}
        {isStudentDetailsModalOpen && (
          <Modal
            isOpen={isStudentDetailsModalOpen}
            onRequestClose={() => {
              setIsStudentDetailsModalOpen(false);
            }}
            name={t2("studentInfos")}
          >
            <StudentDetailsModal id={selectedStudentId}></StudentDetailsModal>
          </Modal>
        )}
        {/* delete sudent modal */}
        {isDeleteStudentModalOpen && (
          <Modal
            isOpen={isDeleteStudentModalOpen}
            onRequestClose={() => {
              setIsDeleteStudentModalOpen(false);
            }}
            name={t2("deleteStudent")}
          >
            <ConfirmActionModal
              promptText={t2("confirmDeleteStudent")}
              action={handeDeleteStudent}
              disableActionBtn={deleteStudentsLoading}
              setModalState={setIsDeleteStudentModalOpen}
            ></ConfirmActionModal>
          </Modal>
        )}
        {/* update sudent modal */}
        {isEditStudentModalOpen && (
          <Modal
            isOpen={isEditStudentModalOpen}
            onRequestClose={() => {
              setIsEditStudentModalOpen(false);
            }}
            name={t2("updateStudent")}
          >
            <EditStudentModal
              id={selectedStudentId}
              setModalState={setIsEditStudentModalOpen}
              student={selectedStudent}
              refetch={refetch}
            ></EditStudentModal>
          </Modal>
        )}
      </div>
      {data?.students && (
        <div
          className={`${styles.pagination} ${
            showGamesTable ? styles.hidden : ""
          }`}
        >
          <p>{t("page")} </p>
          <input
            type="number"
            onFocus={(event) => event.target.select()}
            onClick={(event: any) => event.target.select()}
            defaultValue="1"
            value={page}
            onChange={handlePageInputChange}
          />
          {t("of")}
          {`  ${data?.students.paginatorInfo.lastPage || ""}`}
          <div>
            <button
              onClick={() => {
                setPage(page - 1);
              }}
              disabled={page === 1}
            >
              {"<"}
            </button>
            <button
              onClick={() => {
                setPage(page + 1);
              }}
              disabled={page === data?.students.paginatorInfo.lastPage}
            >
              {">"}
            </button>
          </div>
        </div>
      )}

      {/* Games Table */}
      {showGamesTable && (
        <GamesTable
          studentId={selectedStudentId}
          return={() => setShowGamesTable(false)}
        ></GamesTable>
      )}
    </>
  );
});
Table.displayName = "StudentsTable";

export default Table;

interface ActionCellProps {
  onJoystickClick: () => void;
  onEyeClick: () => void;
  onPenClick: () => void;
  onTrashClick: () => void;
}

function IndeterminateCheckbox({
  indeterminate,
  className = "",
  ...rest
}: { indeterminate?: boolean } & React.HTMLProps<HTMLInputElement>) {
  const ref = React.useRef<HTMLInputElement>(null!);

  React.useEffect(() => {
    if (typeof indeterminate === "boolean") {
      ref.current.indeterminate = !rest.checked && indeterminate;
    }
  }, [ref, indeterminate]);

  return (
    <input
      type="checkbox"
      ref={ref}
      className={className + " cursor-pointer"}
      {...rest}
    />
  );
}

const ActionCell = (props: ActionCellProps) => {
  const { onJoystickClick, onEyeClick, onPenClick, onTrashClick } = props;
  return (
    <div className={styles.actionCell}>
      <ActionButton
        onClick={onJoystickClick}
        icon={<JoystickIcon />}
        className={styles.blue}
      />
      <ActionButton
        onClick={onEyeClick}
        icon={<EyeIcon />}
        className={styles.green}
      />
      <ActionButton
        onClick={onPenClick}
        icon={<PenIcon />}
        className={styles.purple}
      />
      <ActionButton
        onClick={onTrashClick}
        icon={<TrashIcon />}
        className={styles.orange}
      />
    </div>
  );
};

const ActionButton = ({
  icon,
  className,
  onClick,
}: {
  icon: React.ReactNode;
  className: string;
  onClick?: () => void;
}) => {
  return (
    <button
      onClick={onClick}
      className={`${styles.actionButton} ${" "} ${className}`}
      type="button"
    >
      {icon}
    </button>
  );
};
