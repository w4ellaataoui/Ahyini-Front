import { useTranslation } from "next-i18next";
import Image from "next/image";
import * as React from "react";
import ReactSelect from "react-select";
import { useQuery } from "@apollo/client";
import {
  createColumnHelper,
  flexRender,
  getCoreRowModel,
  useReactTable,
} from "@tanstack/react-table";
import { GET_STUDENT_GAMES } from "../../graphql/queries/dashboard";
import spinner from "../../public/img/spinner.gif";
import styles from "../Table/Table.module.scss";
import { LoopIcon } from "../svg";
import Back from "../svg/Back";
import RefreshICon from "../svg/RefreshIcon";

type Game = {
  id: number;
  title: string;
  score: any;
  duration: any;
};
type propsType = {
  studentId: Number;
  return: any;
};
type TableType<T> = { select?: string; actions?: string } & T;

const columnHelper = createColumnHelper<TableType<Game>>();

const GamesTable = React.forwardRef((props: propsType, ref) => {
  const { t } = useTranslation("common");
  const { t: t2 } = useTranslation("parent");

  const [page, setPage] = React.useState(1);
  const [nameFilter, setNameFilter] = React.useState("");
  const [categoryFilter, setCategoryFilter] = React.useState({
    value: "coloring",
    label: t2("coloring"),
  });
  const [term, setTerm] = React.useState("");
  const [category, setCategory] = React.useState("coloring");

  const [rowSelection, setRowSelection] = React.useState({});
  const [selectedIds, setSelectedIds] = React.useState<number[]>([]);
  //to be replaced with the query of games
  const { loading, data, refetch } = useQuery(GET_STUDENT_GAMES, {
    variables: { student_id: props.studentId, page, type: category, term },
    fetchPolicy: "network-only",
  });
  const categoriesOptions = [
    { value: "coloring", label: t2("coloring") },
    { value: "quiz", label: t2("quiz") },
    { value: "game", label: t2("developpementDurable") },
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
    columnHelper.accessor((row) => row.title, {
      id: "name",
      cell: (info) => <span>{info.getValue()}</span>,
      header: () => <span>{t2("gameName")} </span>,
    }),
    columnHelper.accessor((row) => row.score, {
      id: "scoreAverage",
      cell: (info) => <span>{info.getValue()}</span>,
      header: () => <span>{t2("averageScore")}</span>,
    }),
    columnHelper.accessor((row) => row.duration, {
      id: "time",
      cell: (info) => <span>{info.getValue()}</span>,
      header: () => <span>{t2("totalTime")}</span>,
    }),
  ];
  const getRowId = (a: TableType<Game>) => {
    //must be unique
    return a.id.toString();
  };
  const table = useReactTable({
    state: {
      rowSelection,
    },
    getRowId: getRowId,
    data: data?.studentsPlayings.data || [],
    columns,
    getCoreRowModel: getCoreRowModel(),
    onRowSelectionChange: setRowSelection,
  });

  const handleFilterData = (e: React.SyntheticEvent) => {
    e.preventDefault();
    setTerm(nameFilter);
    setCategory(categoryFilter.value);
  };
  const resetFilters = () => {
    setTerm("");
    setNameFilter("");
    setCategoryFilter({ value: "coloring", label: t2("coloring") });
    setCategory("");
  };
  //added this to fix a weird bug that unmounts the component instead of submitting the form when pressing the enter button
  const handleKeyPress = (e: React.KeyboardEvent<HTMLInputElement>) => {
    if (e.key === "Enter") handleFilterData(e);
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
      <div className={styles.actionBar}>
        <form className={styles.filters} onSubmit={handleFilterData}>
          <div className={styles.backBtnWrapper}>
            <button
              role="button"
              className={styles.backBtn}
              onClick={props.return}
            >
              <Back width={30} height={30}></Back>
            </button>
          </div>
          <div className={styles.input}>
            <label htmlFor="gameName">{t2("gameName")}</label>
            <input
              value={nameFilter}
              onChange={(e) => setNameFilter(e.target.value)}
              onKeyDown={handleKeyPress}
              type="text"
            />
          </div>
          <div className={styles.input}>
            <label htmlFor="categories">{t2("categories")}</label>
            <ReactSelect
              onChange={(newValue: any) => setCategoryFilter(newValue)}
              onKeyDown={handleKeyPress}
              defaultValue={categoryFilter}
              options={categoriesOptions}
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
      </div>

      <div style={{ overflowX: "scroll" }}>
        {loading ? (
          <div className="spinner">
            <Image src={spinner} alt="spinner"></Image>
          </div>
        ) : (
          <table className={styles.table} cellSpacing="0" cellPadding="0">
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
      </div>
      {data?.studentsPlayings && (
        <div className={styles.pagination}>
          <p>{t("page")} </p>
          <input
            type="number"
            onFocus={(event) => event.target.select()}
            onClick={(event: any) => event.target.select()}
            defaultValue="1"
            value={page}
          />
          {t("of")}
          {`  ${data?.studentsPlayings.paginatorInfo.lastPage || ""}`}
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
              disabled={page === data?.studentsPlayings.paginatorInfo.lastPage}
            >
              {">"}
            </button>
          </div>
        </div>
      )}
    </>
  );
});
GamesTable.displayName = "GamesTable";

export default GamesTable;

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
